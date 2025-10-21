import React,{useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {width} from 'react-native-dimension';
import Button from '../../../components/button';
import Header from '../../../components/header';
import {colors} from '../../../constants';
import {changePasswordDriver} from '../../../services/profile';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';
import Feather from 'react-native-vector-icons/Feather'
import OverLayLoader from '../../../components/loader';


const ChangePassword = ({navigation}) => {

  const [inputValue, setInputValue] = useState({
    email: '',
    password: '',
    newPassword:'',
  });
  const [isSecure, setIsSecure] = useState(true);
  const [isSecureConfirm, setIsSecureConfirm] = useState(true);
  const [isloading,setIsLoading]=useState(false)

  const handleChangeText = (name, value) => {
    setInputValue({...inputValue, [name]: value});
  };

  console.log(inputValue.newPassword,"kdldlkkdldkldldkldlk");

  useEffect(()=>{
      getUserDetails();
  },[])
  const onPressChangePassword = () => {
    const {email, password,newPassword} = inputValue;
    if (email == '') {
      alert('Email is required');
    } else if (password == '') {
      alert('Password is required');
    }
    else if (newPassword == '') {
        alert('New password is required');
      }
    else {
      let payload = {
        email,
        password,
        newPassword
      };
      setIsLoading(true)
      changePasswordDriver(payload)
        .then(response => {
          setIsLoading(false)
          if (response?.data?.status == 'ok') {
            setInputValue({
              ...inputValue,
              password:"",
              newPassword:"",
            })
             alert(response?.data?.message)
          } else {
            alert(response?.data?.message)
          }
        })
        .catch(error => {
          setIsLoading(false)
          console.log(error, 'error');
        });
    }
  };

  const getUserDetails=async()=>{
    let data=await AsyncStorage.getItem('user')
    data=JSON.parse(data)
    setInputValue({
      ...inputValue,
      email:data?.email
    })
  }

  return (
    <>
    <OverLayLoader isloading={isloading}/>
    <SafeAreaView style={{flex: 1,backgroundColor:colors.white}}>
      <Header text={'Change Password'} drawer={true}/>
      <View style={{marginTop: width(5)}}>
        <Text style={{paddingHorizontal: width(2),color:colors.gray4}}>Email</Text>
        <View
          style={{
            borderBottomWidth: 0.5,
            borderColor: colors.grey,
            marginTop: width(2),
          }}>
          <TextInput
            style={{margin: width(2),color:colors.black}}
            placeholder="Enter your email"
            value={inputValue.email}
            editable={false}
            onChangeText={newText => handleChangeText('email', newText)}
          />
        </View>
        <Text style={{marginTop: width(5), paddingHorizontal: width(2),color:colors.gray4}}>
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
              style={{ margin: width(2),color:colors.black }}
              placeholder="Enter your password"
              secureTextEntry={isSecure}
              placeholderTextColor={colors.gray4}
              value={inputValue.password}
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
        <Text style={{marginTop: width(5), paddingHorizontal: width(2),color:colors.gray4}}>
          New Password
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
              style={{ margin: width(2),color:colors.black }}
              placeholder="Enter your New password"
              secureTextEntry={isSecureConfirm}
              value={inputValue.newPassword}
              placeholderTextColor={colors.gray4}
              onChangeText={newText => handleChangeText('newPassword', newText)}
            />
             </View>
                <Feather
                  name={isSecureConfirm ? 'eye-off' : 'eye'}
                  size={width(5)}
                  color={colors.gray4}
                  onPress={() => setIsSecureConfirm(!isSecureConfirm)}
                />
        </View>
      </View>
      <View
        style={{justifyContent: 'flex-end', flex: 1, marginBottom: width(1)}}>
        <Button heading={'Change Password'} onPress={onPressChangePassword} />
      </View>
    </SafeAreaView>
    </>
  );
};

export default ChangePassword;
