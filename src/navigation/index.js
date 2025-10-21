import {NavigationContainer} from '@react-navigation/native';
import React, {useState} from 'react';
import {ActivityIndicator, View} from 'react-native';
import {useSelector} from 'react-redux';
import {colors} from '../constants';
import AuthStack from './AuthStack';
// import AppStack from "./bottomTab";
import DrawerNavigation from './drawer';

const Navigation = () => {
  const terms = useSelector(state => state.LoginSlice.terms);
  const state = useSelector(state => state.LoginSlice.user);
  const [isloading, setIsLoading] = useState(false);

  if (isloading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size={'large'} color={colors.yellow} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!state ? <AuthStack /> : <DrawerNavigation />}
    </NavigationContainer>
  );
};

export default Navigation;
