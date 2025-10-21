import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {colors} from '../../constants';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {width} from 'react-native-dimension';
import Octicons from 'react-native-vector-icons/Octicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Header = ({text, goBack, logout, handlePress, drawer}) => {
  const navigation = useNavigation();

  const logUserOut = async () => {
    setTimeout(async() => {
      await AsyncStorage.removeItem('user');
    dispatch(setUserData(null));
    }, 1000);
  }

  return (
    <View>
      <View
        style={{
          height: 60,
          justifyContent: 'center',
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: width(3),
          backgroundColor:colors.orangeColor,
        }}>
        {goBack && (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{position: 'absolute', left: width(4)}}>
            <AntDesign name="arrowleft" size={20} color={colors.white} />
          </TouchableOpacity>
        )}
        {drawer && (
          <TouchableOpacity
            onPress={() => navigation.toggleDrawer()}
            style={{position: 'absolute', left: width(4)}}>
            <Octicons name="three-bars" size={22} color="white" />
          </TouchableOpacity>
        )}
        {logout && (
          <TouchableOpacity
            onPress={() => logUserOut}
            style={{position: 'absolute', right: 10}}>
            <MaterialIcons
              onPress={handlePress}
              color={colors.white}
              name="logout"
              size={24}
            />
          </TouchableOpacity>
        )}
        <Text
          style={{
            color: colors.white,
            fontSize: 16,
            fontWeight: 'bold',
          }}>
          {text}
        </Text>
      </View>
    </View>
  );
};

export default Header;
