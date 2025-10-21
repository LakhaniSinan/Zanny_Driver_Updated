import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import React, { useState } from "react";
import { View, SafeAreaView, Text, TouchableOpacity } from "react-native"
import { width } from "react-native-dimension";
import { useDispatch } from "react-redux";
import Button from "../../components/button";
import Header from "../../components/header";
import { colors } from "../../constants";
import { ChangeScreen } from "./SignUp";
import { sendCode } from "../../services/auth";
import { getDriverProfile,updateDriverProfile } from "../../services/profile";
import { useEffect } from "react";
import { setUserData } from "../../redux/slices/Login";
import OverLayLoader from "../../components/loader";

const RidingOption = ({ navigation, route }) => {

    const disptach = useDispatch()
    const [activeItem, setActiveItem] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    let payload = route?.params?.payload;
    console.log(route,"psoposops");
    useFocusEffect(React.useCallback(() => {
        if (route?.name == "RidingOption") {
            ChangeScreen(2)
        }
    }))

    useEffect(()=>{
        if (route?.params?.profile) {
        getUserDetails();
        }
    },[])
    const onPress = () => {
        if (activeItem == "") {
            alert("Please Select One Option")
        }
        else {
            let params={email:payload?.email}
            setIsLoading(true)
            sendCode(params).then((response)=>{
                setIsLoading(false)
                if (response?.data?.status == "success") {
                    // console.log(response?.data,"messgae pos");
                    alert(response?.data?.message);
                    navigation.navigate("CodeVerification",{
                        data:{
                            ...payload,
                            rideOption:activeItem,
                        }
                       })
                } else {
                    alert(response?.data?.message);
                    // console.log(response,"messgae neg");
                }
            }).catch((error)=>{
                setIsLoading(false)
                console.log(error,"errorerror");
            })
           
        }
    }

    const items = ["Car", "Bike", "Scooter", "Bicycle"]

    const getUserDetails=async()=>{
        let data = await AsyncStorage.getItem('user');
        data = JSON.parse(data);
        setIsLoading(true)
        getDriverProfile(data._id).then((response)=>{
            setIsLoading(false)
          if (response?.data?.status == "ok") {
            setActiveItem(response?.data?.data?.rideOption)
          }
        }).catch((error)=>{
            setIsLoading(false)
            console.log(error,"error");
        })
      }

    
      const handleUpdateProfile = async () => {
        let data = await AsyncStorage.getItem('user');
        data = JSON.parse(data);
        const payload = {
            rideOption:activeItem,
        };
        if (activeItem == "") {
          alert('Ride option  is required');
        }   else {
            setIsLoading(true)
          updateDriverProfile(data?._id, payload)
            .then(response => {
                setIsLoading(false)
              if (response?.data?.status == 'ok') {
                console.log(response?.data, 'positve response');
                let newObj = {
                  ...response?.data?.data,
                };
                console.log(newObj,"objecttststts");
                AsyncStorage.setItem('user', JSON.stringify(newObj));
                disptach(setUserData(newObj));
                alert(response?.data?.message);
                getUserDetails();
              } else {
                console.log(response?.data, 'negative response');
              }
            })
            .catch(error => {
                setIsLoading(false)
              console.log(error, 'ioeoioieioei');
            });
        }
      };
      
    return (
        <>
        <OverLayLoader isloading={isLoading}/>
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            {route?.params?.profile  &&
                <Header text={"Riding Option"} goBack />
            }
            <View style={{ marginHorizontal: width(3) }}>
                {items.map(item => {
                    return (
                        <TouchableOpacity
                            onPress={() => setActiveItem(item)}
                            style={{
                                borderWidth: 0.5,
                                borderColor: colors.grey2,
                                marginVertical: width(3),
                                paddingVertical: width(3),
                                borderRadius: 5,
                                paddingHorizontal: width(2),
                                backgroundColor: activeItem != item ? "white" : colors.yellow

                            }}>
                            <Text style={{ color: activeItem == item ? "white" : colors.yellow }}>{item}</Text>
                        </TouchableOpacity>
                    )
                })}
            </View>
            <View style={{ justifyContent: "flex-end", flex: 1, marginBottom: width(1) }}>
                {route?.params?.profile  ?
                    <Button heading={"Update"} onPress={handleUpdateProfile} />
                    :
                    <Button heading={"Next"} onPress={onPress} />
                }
            </View>
        </SafeAreaView >
        </>
    )
}

export default RidingOption