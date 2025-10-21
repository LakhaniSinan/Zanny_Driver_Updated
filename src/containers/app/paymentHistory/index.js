import React from 'react';
import {View, SafeAreaView, Text, FlatList} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getDriverPaymentHistory} from '../../../services/profile';
import {useState, useEffect} from 'react';
import Header from '../../../components/header';
import {width} from 'react-native-dimension';
import Fontisto from 'react-native-vector-icons/Fontisto';
import OverLayLoader from '../../../components/loader';
import { colors } from '../../../constants';
// import Loader from "../../../components/"

const PaymentHistory = () => {
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [isloading, setIsLoading] = useState(false);

  useEffect(() => {
    handlegetDriverPaymentHistory();
  }, []);

  const handlegetDriverPaymentHistory = async () => {
    let data = await AsyncStorage.getItem('user');
    data = JSON.parse(data);
    setIsLoading(true);
    getDriverPaymentHistory(data?._id)
      .then(res => {
        console.log(res?.data, 'datatttat');
        if (res?.data?.status == 'ok') {
          setIsLoading(false);
          setPaymentHistory(res?.data?.data);
        } else {
          setIsLoading(false);
        }
      })
      .catch(error => {
        console.log(error, 'errorerrorerrorerror');
        setIsLoading(false);
      });
  };

  console.log(paymentHistory, 'lkdkllklklkklkkl');

  return (
    <>
      <OverLayLoader isloading={isloading} />
      <SafeAreaView style={{flex: 1,backgroundColor:colors.white}}>
        <Header text="Payment History" drawer={true} />
        <View style={{flex: 1}}>
          {/* {paymentHistory.length == 0 && (
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Text style={{fontSize: 16, color: 'black'}}>No Data Found</Text>
            </View>
          )} */}
          {/* {paymentHistory.length > 0 && ( */}
          <FlatList
            onRefresh={handlegetDriverPaymentHistory}
            refreshing={isloading}
            ListEmptyComponent={() => {
              return (
                <View
                  style={{
                    alignItems: 'center',
                    flex:1,
                    justifyContent:"center",
                    marginTop:width(70)
                  }}>
                  <Text style={{fontSize: 16,fontWeight:"bold", color: 'black'}}>
                    No Data Found
                  </Text>
                </View>
              );
            }}
            data={paymentHistory}
            renderItem={({item, index}) => (
              <>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: width(2),
                    borderBottomWidth: 0.5,
                    borderColor: 'grey',
                  }}>
                  <View style={{marginLeft: width(2)}}>
                    <Fontisto name="arrow-down" color="green" size={20} />
                  </View>
                  <View style={{marginLeft: width(2)}}>
                    <Text
                      style={{
                        color: 'black',
                        fontSize: 16,
                        fontWeight: '500',
                      }}>
                      Amount : £{item?.amount}
                    </Text>
                    <Text
                      style={{
                        color: 'black',
                        fontSize: 16,
                        fontWeight: '500',
                      }}>
                      Date : {item?.date}
                    </Text>
                  </View>
                </View>
              </>
            )}
          />
          {/* )} */}
        </View>
      </SafeAreaView>
    </>
  );
};

export default PaymentHistory;
