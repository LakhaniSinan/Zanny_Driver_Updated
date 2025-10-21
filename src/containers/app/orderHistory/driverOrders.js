import React from 'react';
import {View, Text, SafeAreaView} from 'react-native';
import Header from '../../../components/header';
import {getOrderByDriverId} from '../../../services/orders';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useEffect} from 'react';
import {useState} from 'react';
import OrderCards from '../../../components/orderCards';
import {colors} from '../../../constants';
import {useFocusEffect} from '@react-navigation/native';

const DriverOrders = ({route}) => {
  console.log(route?.name, 'Salman');
  const [isLoading, setIsLoading] = useState(false);
  const [orders, setOrders] = useState([]);

  const handlegetOrders = async () => {
    let data = await AsyncStorage.getItem('user');
    data = JSON.parse(data);
    console.log(data._id, 'idddddddddd');
    setIsLoading(true);
    getOrderByDriverId(data._id)
      .then(response => {
        if (response?.data?.status == 'ok') {
          let tempArr = [];
          if (route?.name == 'currentOrders') {
            console.log(response.data, 'respppppp');
            let res = response?.data?.data;
            res.map((item, ind) => {
              if (
                item?.deliveryStatus == 'Confirmed' ||
                item?.deliveryStatus == 'Collected'
              ) {
                tempArr.push(item);
              }
            });
            setOrders(tempArr);
                setIsLoading(false);
          }
          else{
            let res = response?.data?.data;
            res.map((item, ind) => {
              if (
                item?.deliveryStatus == 'Delivered'
              ) {
                tempArr.push(item);
              }
            });
            setOrders(tempArr)
            setIsLoading(false)
          }
        } else {
          console.log(response.data, 'respppppp elseeeee');
          setIsLoading(false);
        }
      })
      .catch(error => {
        console.log(error, 'error');
        setIsLoading(false);
      });
  };

  useFocusEffect(
    React.useCallback(() => {
      handlegetOrders();
    }, []),
  );

  return (
    <SafeAreaView style={{flex: 1,backgroundColor:colors.white}}>
      {orders?.length > 0 ? (
        <OrderCards
          orders={orders}
          handlegetOrders={handlegetOrders}
          isLoading={isLoading}
          type="myOrders"
        />
      ) : (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <Text style={{color: colors.black, fontWeight: '600'}}>
            No Order found
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default DriverOrders;
