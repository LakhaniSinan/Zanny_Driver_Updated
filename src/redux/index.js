import {configureStore} from '@reduxjs/toolkit';
import {combineReducers} from 'redux';
import LoginSlice, {setUserData} from './slices/Login';
import AsyncStorage from '@react-native-async-storage/async-storage';

const reducer = combineReducers({
  LoginSlice,
});

const store = configureStore({
  reducer,
});

const getUserData = async () => {
  let data = await AsyncStorage.getItem('user');
  data = JSON.parse(data);
  store.dispatch(setUserData(data));
};

getUserData();

export default store;
