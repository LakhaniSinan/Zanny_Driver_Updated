import { createDrawerNavigator } from '@react-navigation/drawer';
import React from 'react';
import { useWindowDimensions } from 'react-native';
import DrawerContent from './driverContent';
import OrderStack from "../orderStack";
import ProfileStack from "../ProfileStack";
import HistoryStack from "../historyStack";
import ChangePassword from '../../containers/app/profile/changePassword';
import Faq from '../../containers/app/faq';
import PaymentHistory from "../../containers/app/paymentHistory/index"
import AddSupportMsg from '../../containers/app/support/addSupportMsg';

const Drawer = createDrawerNavigator();

function DrawerNavigation(props) {
  const dimensions = useWindowDimensions();
  const isLargeScreen = dimensions.width >= 768;
  return (
    <Drawer.Navigator drawerContent={props => <DrawerContent {...props} />}>
      <Drawer.Screen
        name="Available Orders"
        component={OrderStack}
        options={{
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="My Orders"
        component={HistoryStack}
        options={{
          headerShown: false,
        }}
      />

      <Drawer.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={ChangePassword}
        options={{
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="FAQs"
        component={Faq}
        options={{
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="Payment History"
        component={PaymentHistory}
        options={{
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="Support"
        component={AddSupportMsg}
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
}

export default DrawerNavigation;
