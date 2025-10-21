import React, { useState } from "react"
import { View, Text, SafeAreaView } from "react-native"
import Header from "../../components/header"
import { createStackNavigator } from '@react-navigation/stack';
import PersonalInfo from "./PersonalInfo";
import License from "./License";
import RidingOption from "./RidingOption";
import Location from "./Location";
import Steps from "../../components/stepIndicator";
import { width } from "react-native-dimension";
import CodeVerification from "./codeVerification";
import { color } from "react-native-reanimated";
import { colors } from "../../constants";
const Stack = createStackNavigator();

let topView = null

const labels = ["Personal Info", "License Image", "Ride Option"];


const SignUp = () => {
    const currentStep = 0

    return (
        <SafeAreaView style={{ flex: 1,backgroundColor:colors.white }}>
            <Header goBack={true} text={"Sign Up"} />
            <View style={{ marginTop: width(4) }}>
                <Steps
                    ref={(ref) => topView = ref}
                    steps={3}
                    labels={labels}
                    currentStep={currentStep}
                />
            </View>

            <Stack.Navigator>
                <Stack.Screen options={{
                    headerShown: false
                }}
                    name="Personal"
                    component={PersonalInfo}
                />
                <Stack.Screen options={{
                    headerShown: false
                }}
                    name="License"
                    component={License}
                />
                <Stack.Screen options={{
                    headerShown: false
                }}
                    name="RidingOption"
                    component={RidingOption}
                />
                <Stack.Screen options={{
                    headerShown: false
                }}
                    name="Location"
                    component={Location}
                />
                 {/* <Stack.Screen options={{
                    headerShown: false
                }}
                    name="CodeVerification"
                    component={CodeVerification}
                /> */}
            </Stack.Navigator>
            
        </SafeAreaView>
    )
}

export const ChangeScreen = (id) => {
    topView?.changeScreen(id)
}

export default SignUp