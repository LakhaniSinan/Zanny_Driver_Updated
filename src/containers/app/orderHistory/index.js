import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Header from '../../../components/header';
import {colors} from '../../../constants/index';
import DriverOrders from './driverOrders';
import {width} from 'react-native-dimension';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {SafeAreaView} from 'react-native';

const Tab = createBottomTabNavigator();

function OrderHistory() {
  return (
    <>
      <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
        <Header text="My Orders" drawer={true} />
        <Tab.Navigator
          initialRouteName="currentOrders"
          screenOptions={{
            // tabBarActiveTintColor: 'black',
            // tabBarLabelStyle: {fontSize: 14},
            // tabBarIndicatorStyle: {backgroundColor: 'black'},
            headerShown: false,
            tabBarPosition: 'top',
            tabBarHideOnKeyboard: true,
            tabBarActiveTintColor: colors.yellow,
            tabBarInactiveTintColor: colors.black,
            tabBarStyle: {
              backgroundColor: colors.white,
              // paddingBottom: width(2),
              paddingTop: width(1.5),
              height: width(18),
            },
            tabBarLabelStyle: {
              fontSize: 14,
            },
          }}
          style={{marginTop: width(2)}}>
          <Tab.Screen
            name="currentOrders"
            component={DriverOrders}
            options={{
              headerShown: false,
              tabBarLabel: 'Current Orders',
              tabBarIcon: ({color, focused}) => {
                return (
                  <Ionicons
                    name="fast-food"
                    color={focused ? colors.yellow : colors.black}
                    size={20}
                  />
                );
              },
            }}
          />
          <Tab.Screen
            name="pastOrders"
            component={DriverOrders}
            options={{
              headerShown: false,
              tabBarLabel: 'Past Orders',
              tabBarIcon: ({color, focused}) => {
                return (
                  <MaterialCommunityIcons
                    name="food-croissant"
                    color={focused ? colors.yellow : colors.black}
                    size={20}
                  />
                );
              },
            }}
          />
        </Tab.Navigator>
      </SafeAreaView>
    </>
  );
}
export default OrderHistory;
