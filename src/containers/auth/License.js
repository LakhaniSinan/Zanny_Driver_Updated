import {useFocusEffect} from '@react-navigation/native';
import React from 'react';
import {View, SafeAreaView, Text, TouchableOpacity} from 'react-native';
import {width, height} from 'react-native-dimension';
import Button from '../../components/button';
import {ChangeScreen} from './SignUp';
import {colors} from '../../constants';
import Header from '../../components/header';
import ImagePicker from '../../components/imagepicker';
import {useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useEffect} from 'react';
import {getDriverProfile, updateDriverProfile} from '../../services/profile';
import {setUserData} from '../../redux/slices/Login';
import {useDispatch} from 'react-redux';
import OverLayLoader from '../../components/loader';

const License = ({navigation, route}) => {
  const disptach = useDispatch();
  const data = route?.params?.payload;
  console.log(route, 'ieoiioeiieoeoi');

  const [licenseImage, setLicenseImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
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

  useEffect(() => {
    if (route?.params?.profile) {
      getUserDetails();
    }
  }, []);
  useFocusEffect(
    React.useCallback(() => {
      if (route?.name == 'License') {
        ChangeScreen(1);
      }
    }),
  );

  const onPress = () => {
    if (licenseImage == null) {
      alert('License Image is required');
    } else {
      navigation.navigate('RidingOption', {
        payload: {
          ...data,
          licenseImage,
        },
      });
    }
  };

  const getImage = image => {
    setLicenseImage(image);
  };

  const getUserDetails = async () => {
    let data = await AsyncStorage.getItem('user');
    data = JSON.parse(data);
    setIsLoading(true);
    getDriverProfile(data._id)
      .then(response => {
        setIsLoading(false);
        if (response?.data?.status == 'ok') {
          setLicenseImage(response?.data?.data?.licenseImage);
        }
      })
      .catch(error => {
        setIsLoading(false);
        console.log(error, 'error');
      });
  };

  const handleUpdateProfile = async () => {
    let data = await AsyncStorage.getItem('user');
    data = JSON.parse(data);
    const payload = {
      licenseImage,
    };
    if (licenseImage == null) {
      alert('License image is required');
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

  return (
    <>
      <OverLayLoader isloading={isLoading} />
      <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
        {route?.params?.profile && <Header text={'License Image'} goBack />}
        <View style={{marginTop: width(5)}}>
          {!route?.params?.profile && (
            <Text
              style={{
                paddingHorizontal: width(4),
                fontWeight: 'bold',
                fontSize: 15,
                color: colors.gray4,
                textAlign: 'center',
              }}>
              Upload License Image
            </Text>
          )}
        </View>
        <ImagePicker
          viewStyle={{
            borderColor: colors.gray4,
            width: width(90),
            height: height(30),
            borderRadius: width(2),
            marginTop: height(3),
            marginHorizontal: width(4),
            borderWidth: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          getImage={getImage}
          image={licenseImage}
          imageStyle={{
            width: width(90),
            height: height(30),
            borderRadius: 10,
            marginVertical: height(3),
            marginHorizontal: width(4),
          }}
        />
        <View
          style={{flex: 1, justifyContent: 'flex-end', marginBottom: width(1)}}>
          {route?.params?.profile ? (
            <Button heading={'Update'} onPress={handleUpdateProfile} />
          ) : (
            <Button heading={'Next'} onPress={onPress} />
          )}
        </View>
      </SafeAreaView>
    </>
  );
};
export default License;
