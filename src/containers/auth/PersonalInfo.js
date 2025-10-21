import {useFocusEffect} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  TouchableOpacity,
  SafeAreaView,
  View,
  Text,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import {width, height} from 'react-native-dimension';
import Button from '../../components/button';
import {colors} from '../../constants';
import {ChangeScreen} from './SignUp';
import Header from '../../components/header';
import ImagePicker from '../../components/imagepicker';
import {getDriverProfile, updateDriverProfile} from '../../services/profile';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {setUserData} from '../../redux/slices/Login';
import {useDispatch} from 'react-redux';
import {ScrollView} from 'react-native-gesture-handler';
import Feather from 'react-native-vector-icons/Feather';
import messaging from '@react-native-firebase/messaging';
import OverLayLoader from '../../components/loader';

const PersonalInfo = ({navigation, route}) => {
  const disptach = useDispatch();
  const [inputValue, setInputValue] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    password: '',
    fcm: '',
    driverImage: null,
  });

  const handleChangeText = (name, value) => {
    setInputValue({...inputValue, [name]: value});
  };

  useEffect(() => {
    if (route?.params?.profile) {
      getUserDetails();
    }
  }, []);
  console.log(route, 'ROUTEEE=>>>>');
  let options = {
    title: 'Select Image',
    customButtons: [
      {
        name: 'customOptionKey',
        title: 'Choose Photo from Custom Option',
      },
    ],
    storageOptions: {
      skipBackup: true,
      path: 'images',
    },
  };

  const [image, setImagePath] = useState({});

  useFocusEffect(
    React.useCallback(() => {
      if (!route.params) {
        ChangeScreen(0);
      }
    }),
  );

  const getImage = (image, type) => {
    setInputValue({
      ...inputValue,
      [type]: image,
    });
  };

  const onPress = () => {
    navigation.navigate('License');
  };

  const [isSecure, setIsSecure] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (Platform.OS == 'ios') {
      requestUserPermission();
    } else {
      checkPermission();
    }
  }, []);

  const requestUserPermission = async () => {
    try {
      const authStatus = await messaging().requestPermission();
      checkPermission();
    } catch (error) {}
  };

  const checkPermission = async () => {
    try {
      let enabled = await messaging().hasPermission();
      if (enabled) {
        getToken();
      } else {
        requestUserPermission();
      }
    } catch (error) {}
  };

  const getToken = async () => {
    let token = await messaging().getToken();
    console.log(token, 'tokennnnnnnnnnnnnnnnnnnn');
    setInputValue({...inputValue, fcm: token});
  };

  const getUserDetails = async () => {
    let data = await AsyncStorage.getItem('user');
    data = JSON.parse(data);
    setIsLoading(true);
    getDriverProfile(data._id)
      .then(response => {
        setIsLoading(false);
        if (response?.data?.status == 'ok') {
          setInputValue({
            email: response?.data?.data?.email,
            name: response?.data?.data?.name,
            address: response?.data?.data?.address,
            phoneNumber: response?.data?.data?.phoneNumber,
            driverImage: response?.data?.data?.driverImage,
          });
        }
      })
      .catch(error => {
        setIsLoading(false);
        console.log(error, 'error');
      });
  };
  const handleOnPressNext = () => {
    const {name, email, phoneNumber, password, fcm} = inputValue;
    if (name == '') {
      alert('Name is required');
    } else if (email == '') {
      alert('Email is required');
    } else if (phoneNumber == '') {
      alert('Phone number is required');
    } else if (password == '') {
      alert('Password is required');
    } else {
      let dataaa = {
        ...inputValue,
        driverImage: '',
      };
      navigation.navigate('License', {
        payload: dataaa,
      });
    }
  };

  const handleUpdateProfile = async () => {
    let data = await AsyncStorage.getItem('user');
    data = JSON.parse(data);
    const {email, name, phoneNumber, driverImage} = inputValue;
    const payload = {
      name,
      phoneNumber,
      driverImage,
    };
    if (email == '') {
      alert('Email is required');
    } else if (name == '') {
      alert('Name is required');
    } else if (phoneNumber == '') {
      alert('Phone number is required');
    } else if (driverImage == null) {
      alert('Profile image is required');
    } else {
      setIsLoading(true);
      updateDriverProfile(data?._id, payload)
        .then(response => {
          setIsLoading(false);
          if (response?.data?.status == 'ok') {
            console.log(response?.data, 'positve response');
            let newObj = {
              ...response?.data?.data,
            };
            console.log(newObj, 'objecttststts');
            AsyncStorage.setItem('user', JSON.stringify(newObj));
            disptach(setUserData(newObj));
            alert(response?.data?.message);
            getUserDetails();
          } else {
            console.log(response?.data, 'negative response');
          }
        })
        .catch(error => {
          setIsLoading(false);
          console.log(error, 'ioeoioieioei');
        });
    }
  };

  const showAlert = () => {
    Alert.alert(
      'Confirmation',
      'Are you sure you want to delete this account?',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {text: 'OK', onPress: () => deleteAccount()},
      ],
    );
  };

  const deleteAccount = async () => {
    let data = await AsyncStorage.getItem('user');
    data = JSON.parse(data);
    let payload = {
      isActive: 'Deleted',
    };
    setIsLoading(true);
    updateDriverProfile(data?._id, payload)
      .then(response => {
        setIsLoading(false);
        if (response.data.status == 'error') {
          // setIsVisible(false);
          alert(response?.data.message);
        } else {
          // setIsVisible(false)
          alert('Account deleted successfully');
          AsyncStorage.removeItem('user');
          disptach(setUserData(null));
        }
      })
      .catch(err => {
        setIsLoading(false);
        setIsVisible(false);
      });
  };

  return (
    <>
      <OverLayLoader isloading={isLoading} />
      <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
        {route.params && <Header text={'Personal Information'} goBack />}
        <ScrollView>
          {route?.params?.profile && (
            <View style={{alignItems: 'center'}}>
              <ImagePicker
                viewStyle={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: width(5),
                  borderRadius: 50,
                  borderWidth: 0.3,
                  borderColor: colors.gray4,
                  height: 100,
                  width: 100,
                }}
                subtext="Upload Profile Image"
                getImage={getImage}
                type="driverImage"
                image={
                  inputValue.driverImage
                    ? inputValue.driverImage
                    : 'https://amberstore.pk/uploads/101593792-images.jpeg'
                }
                imageStyle={{
                  width: width(30),
                  height: height(15),
                  borderRadius: 100,
                  marginTop: width(3),
                }}
              />
            </View>
          )}

          <View style={{marginTop: width(8)}}>
            <Text style={{paddingHorizontal: width(2), color: colors.gray4}}>
              Name
            </Text>
            <View
              style={{
                borderBottomWidth: 0.5,
                borderColor: colors.grey,
                marginTop: width(2),
              }}>
              <TextInput
                style={{margin: width(2), color: colors.black}}
                placeholder="Enter your name"
                placeholderTextColor={colors.gray4}
                value={inputValue.name}
                onChangeText={newText => handleChangeText('name', newText)}
              />
            </View>
            <Text
              style={{
                marginTop: width(5),
                paddingHorizontal: width(2),
                color: colors.gray4,
              }}>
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
                value={inputValue.email}
                placeholderTextColor={colors.gray4}
                onChangeText={newText => handleChangeText('email', newText)}
                editable={route?.params?.profile ? false : true}
              />
            </View>
            <Text
              style={{
                marginTop: width(5),
                paddingHorizontal: width(2),
                color: colors.gray4,
              }}>
              Phone Number
            </Text>
            <View
              style={{
                borderBottomWidth: 0.5,
                borderColor: colors.grey,
                marginTop: width(2),
              }}>
              <TextInput
                style={{margin: width(2), color: colors.black}}
                placeholder="Enter your phone number"
                keyboardType="numeric"
                value={inputValue.phoneNumber}
                placeholderTextColor={colors.gray4}
                onChangeText={newText =>
                  handleChangeText('phoneNumber', newText)
                }
              />
            </View>
            {route?.params?.profile ? null : (
              <>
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
                    marginBottom: width(5),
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
                      onChangeText={newText =>
                        handleChangeText('password', newText)
                      }
                    />
                  </View>
                  <Feather
                    name={isSecure ? 'eye-off' : 'eye'}
                    size={width(5)}
                    color={colors.gray4}
                    onPress={() => setIsSecure(!isSecure)}
                  />
                </View>
              </>
            )}
          </View>
        </ScrollView>
        <View style={{marginBottom: width(1)}}>
          {!route.params ? (
            <Button heading={'Next'} onPress={handleOnPressNext} />
          ) : (
            <>
              <Button heading={'Update'} onPress={handleUpdateProfile} />
              <Button heading={'Delete Profile'} onPress={showAlert} />
            </>
          )}
        </View>
      </SafeAreaView>
    </>
  );
};
export default PersonalInfo;
