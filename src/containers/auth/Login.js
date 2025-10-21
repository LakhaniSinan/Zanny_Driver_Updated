import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {width} from 'react-native-dimension';
import {useDispatch} from 'react-redux';
import Button from '../../components/button';
import Header from '../../components/header';
import {colors} from '../../constants';
import {setUserData} from '../../redux/slices/Login';
import {loginDriver} from '../../services/auth';
import Feather from 'react-native-vector-icons/Feather';
import messaging from '@react-native-firebase/messaging';
import {
  checkNotifications,
  requestNotifications,
} from 'react-native-permissions';

const Login = ({navigation}) => {
  const disptach = useDispatch();

  const [inputValue, setInputValue] = useState({
    email: '',
    password: '',
    fcm: '',
  });
  const handleChangeText = (name, value) => {
    setInputValue({...inputValue, [name]: value});
  };
  const [isLoading, setIsLoading] = useState(false);
  const [isSecure, setIsSecure] = useState(true);

  const requestNotificationPermissions = () => {
    checkNotifications()
      .then(({status}) => {
        if (status !== 'granted') {
          requestNotifications(['alert', 'sound']).then(
            ({status: statusssss, settings}) => {
              if (Platform.OS == 'ios') {
                requestUserPermission();
              } else {
                checkPermission();
              }
            },
          );
        } else {
          if (Platform.OS == 'ios') {
            requestUserPermission();
          } else {
            checkPermission();
          }
        }
      })
      .catch(errorrrr => {
        console.log(errorrrr, 'NOTIFICATION_ERRORRRRR');
      });
  };

  const requestUserPermission = async () => {
    try {
      const authStatus = await messaging().requestPermission();
      checkPermission();
    } catch (error) {
      console.log(error, 'erorroorororoorororororo');
    }
  };

  const checkPermission = async () => {
    try {
      let enabled = await messaging().hasPermission();
      if (enabled) {
        let token = await messaging().getToken();
        setInputValue({...inputValue, fcm: token});
      } else {
        requestUserPermission();
      }
    } catch (error) {
      console.log(error, 'immmmmmmmmmmmmmmmmmmmm');
    }
  };

  useEffect(() => {
    setTimeout(() => {
      requestNotificationPermissions();
    }, 1000);
  }, []);

  const getToken = async () => {
    let token = await messaging().getToken();
    console.log(token, 'tokennnnnnnnnnnnnnnnnnnn');
    setInputValue({...inputValue, fcm: token});
  };

  const onPressLogin = () => {
    const {email, password, fcm} = inputValue;
    if (email == '') {
      alert('Email is required');
    } else if (password == '') {
      alert('Password is required');
    } else {
      let payload = {
        email,
        password,
        fcm,
      };
      setIsLoading(true);
      loginDriver(payload)
        .then(response => {
          if (response?.data?.status == 'ok') {
            if (response?.data?.data?.userDetails?.isApprove == true) {
              setIsLoading(false);
              setInputValue({
                email: '',
                password: '',
              });
              let newObj = {
                ...response?.data?.data?.userDetails,
              };
              AsyncStorage.setItem('user_token', response.data.data.token);
              AsyncStorage.setItem('user', JSON.stringify(newObj));
              disptach(setUserData(newObj));
            } else {
              setIsLoading(false);
              console.log(response?.data, 'negative');
              alert('You are not approve please contact admin');
            }
          } else {
            setIsLoading(false);
            console.log(response?.data, 'negative');
            alert(response?.data?.message);
          }
        })
        .catch(error => {
          setIsLoading(false);
          console.log(error, 'error');
        });
    }
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <Header text={'Sign In'} />
      <View style={{alignItems: 'center', marginTop: width(3)}}>
        <Text style={{fontSize: 24, fontWeight: '600', color: colors.gray4}}>
          Zanny Driver
        </Text>
      </View>
      <View style={{marginTop: width(5)}}>
        <Text style={{paddingHorizontal: width(2), color: colors.gray4}}>
          Email
        </Text>
        <View
          style={{
            borderBottomWidth: 0.5,
            borderColor: colors.grey,
            marginTop: width(2),
          }}>
          <TextInput
            style={{margin: width(2), color: colors.black}}
            placeholder="Enter your email"
            placeholderTextColor={colors.gray4}
            value={inputValue.email}
            onChangeText={newText => handleChangeText('email', newText)}
          />
        </View>
        <Text
          style={{
            marginTop: width(5),
            paddingHorizontal: width(2),
            color: colors.gray4,
          }}>
          Password
        </Text>
        <View
          style={{
            borderBottomWidth: 0.5,
            borderColor: colors.grey,
            marginTop: width(2),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingRight: width(4),
          }}>
          <View style={{width: '90%'}}>
            <TextInput
              style={{margin: width(2), color: colors.black}}
              placeholder="Enter your password"
              secureTextEntry={isSecure}
              value={inputValue.password}
              placeholderTextColor={colors.gray4}
              onChangeText={newText => handleChangeText('password', newText)}
            />
          </View>
          <Feather
            name={isSecure ? 'eye-off' : 'eye'}
            size={width(5)}
            color={colors.gray4}
            onPress={() => setIsSecure(!isSecure)}
          />
        </View>
      </View>
      <View
        style={{
          marginTop: width(5),
          marginHorizontal: width(2),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <Text style={{color: colors.black}}>Dont't have Account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text
            style={{
              marginLeft: width(2),
              fontSize: 16,
              textDecorationLine: 'underline',
              fontWeight: '600',
              color: colors.gray4,
            }}>
            Register Here
          </Text>
        </TouchableOpacity>
      </View>
      <View
        style={{justifyContent: 'flex-end', flex: 1, marginBottom: width(1)}}>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text
            style={{
              alignSelf: 'flex-end',
              fontSize: 16,
              textDecorationLine: 'underline',
              fontWeight: '600',
              marginRight: width(5),
              marginBottom: width(5),
              color: colors.gray4,
            }}>
            Forgot Password
          </Text>
        </TouchableOpacity>
        {isLoading ? (
          <ActivityIndicator color={colors.yellow} size={'large'} />
        ) : (
          <Button heading={'Sign In'} onPress={onPressLogin} />
        )}
      </View>
    </SafeAreaView>
  );
};

export default Login;
