import React from "react"
import { createStackNavigator } from '@react-navigation/stack';
import Orders from '../containers/app/orders';
import OrderDetails from '../containers/app/orderDetails';
import MapScreen from "../containers/app/mapScreen";

const Stack = createStackNavigator();

function OrderStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen options={{
                headerShown: false
            }}
                name="Orders"
                component={Orders}
            />
            <Stack.Screen options={{
                headerShown: false
            }}
                name="OrderDetails"
                component={OrderDetails}
            />
            <Stack.Screen options={{
                headerShown: false
            }}
                name="MapScreen"
                component={MapScreen}
            />
        </Stack.Navigator>
    );
}

export default OrderStack