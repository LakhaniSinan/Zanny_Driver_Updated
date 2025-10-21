import { createStackNavigator } from '@react-navigation/stack';
import Login from '../containers/auth/Login';
import React from "react"
import SignUp from '../containers/auth/SignUp';
import CodeVerification from '../containers/auth/codeVerification';
import ResetPassword from '../containers/auth/resetPassword';
import ForgotPassword from '../containers/auth/forgotPassword';
const Stack = createStackNavigator();

function AuthStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen options={{
                headerShown:false
            }}
                name="Login"
                component={Login}
            />
            <Stack.Screen options={{
                headerShown:false
            }}
                name="SignUp"
                component={SignUp}
            />
           <Stack.Screen options={{
                headerShown:false
            }}
                name="CodeVerification"
                component={CodeVerification}
            />
             <Stack.Screen options={{
                headerShown:false
            }}
                name="ResetPassword"
                component={ResetPassword}
            />
             <Stack.Screen options={{
                headerShown:false
            }}
                name="ForgotPassword"
                component={ForgotPassword}
            />
        </Stack.Navigator>
    );
}

export default AuthStack