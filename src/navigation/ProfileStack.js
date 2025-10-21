import React from "react"
import { createStackNavigator } from '@react-navigation/stack';
import Profile from '../containers/app/profile';
import License from "../containers/auth/License";
import PersonalInfo from "../containers/auth/PersonalInfo";
import RidingOption from "../containers/auth/RidingOption";
import AccountInformation from "../containers/app/profile/accountInformation";
import Support from "../containers/app/support"
import AddSupportMsg from "../containers/app/support/addSupportMsg"
const Stack = createStackNavigator();

function HistoryStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen options={{
                headerShown: false
            }}
                name="Profile"
                component={Profile}
            />
            <Stack.Screen options={{
                headerShown: false
            }}
                name="License"
                component={License}
                initialParams={{profile:true}}
            />
            <Stack.Screen options={{
                headerShown: false
            }}
                name="Personal"
                component={PersonalInfo}
                initialParams={{profile:true}}
            />
             <Stack.Screen options={{
                headerShown: false
            }}
                name="AccountInformation"
                component={AccountInformation}
                initialParams={{profile:true}}
            />
            <Stack.Screen options={{
                headerShown: false
            }}
                name="RidingOption"
                component={RidingOption}
                initialParams={{profile:true}}
            />
            <Stack.Screen options={{
                headerShown: false
            }}
                name="Support"
                component={Support}
                initialParams={{profile:true}}
            />
            <Stack.Screen options={{
                headerShown: false
            }}
                name="AddSupportMsg"
                component={AddSupportMsg}
                initialParams={{profile:true}}
            />
        </Stack.Navigator>
    );
}

export default HistoryStack