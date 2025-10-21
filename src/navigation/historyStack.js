import React from "react"
import { createStackNavigator } from '@react-navigation/stack';
import OrderDetails from '../containers/app/orderDetails';
import OrderHistory from "../containers/app/orderHistory";
import MapScreen from "../containers/app/mapScreen";

const Stack = createStackNavigator();

function HistoryStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen options={{
                headerShown: false
            }}
                name="Orders"
                component={OrderHistory}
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

export default HistoryStack