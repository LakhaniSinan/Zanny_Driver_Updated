import React, {useState, useRef} from 'react';
import {
  TouchableOpacity,
  Text,
  SafeAreaView,
  View,
  StyleSheet,
  Image,
  FlatList,
  TextInput,
} from 'react-native';
import {width, height} from 'react-native-dimension';
import {useDispatch} from 'react-redux';
import Header from '../../../components/header';
import {colors} from '../../../constants';
import OrderVideoModal from './orderVideoModal';
import LinearGradient from 'react-native-linear-gradient';
import {updateOrderStatus} from '../../../services/orders';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {helper} from '../../../helper';
import {useEffect} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import {getPerKmCharges} from '../../../services/orders';
import {useFocusEffect} from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';

const OrderDetails = ({navigation, route}) => {
  const {orderData, type} = route.params;
  // console.log(type, 'typetypetype');
  const disptach = useDispatch();
  const [btnStatus, setBtnStatus] = useState('confirm');
  const [otpCode, setOtpCode] = useState('');
  const [currentLoaction, setCurrentLocation] = useState({
    latitude: 0,
    longitude: 0,
  });
  const [deliveryCharges, setDeliveryCharges] = useState(0);
  const [videoUri, setVideoUri] = useState('');
  const ref = useRef();

  // console.log(orderData?.order,"orderData========>");
  // console.log(orderData?.merchantDetails?.longitude,"orderData Longggg");

  // useEffect(
  //   useFocusEffect(()=>{
  //     handelgetDeliveryCharges();
  //   },[])
  //   )

  useEffect(() => {
    handelgetDeliveryCharges();
    handlegetDsitance();
  }, []);
  const handleOrderStatus = async (isPicked, deliveryStatus, video) => {
    console.log(
      isPicked,
      deliveryStatus,
      video,
      'isPicked, deliveryStatus, video',
    );

    if (deliveryStatus === 'Collected' || deliveryStatus == 'Confirmed') {
      let data = await AsyncStorage.getItem('user');
      data = JSON.parse(data);
      let driverDetails = {
        name: data?.name,
        phoneNumber: data?.phoneNumber,
        email: data?.email,
        driverImage: data?.driverImage,
      };
      var payload = {
        Id: orderData._id,
        driverId: data._id,
        driverDetails: driverDetails,
        isPicked: isPicked,
        deliveryStatus: deliveryStatus,
        customerDistance: orderData?.customerDistance,
        merchantDistance: orderData?.merchantDistance,
        userId: orderData.userId,
      };
    } else {
      let data = await AsyncStorage.getItem('user');
      data = JSON.parse(data);
      let driverDetails = {
        name: data?.name,
        phoneNumber: data?.phoneNumber,
        email: data?.email,
        driverImage: data?.driverImage,
      };
      var payload = {
        Id: orderData._id,
        driverId: data._id,
        driverDetails: driverDetails,
        isPicked: isPicked,
        deliveryStatus: deliveryStatus,
        customerDistance: orderData?.customerDistance,
        merchantDistance: orderData?.merchantDistance,
        videoUrl: '',
        userId: orderData.userId,
      };
    }
    updateOrderStatus(payload)
      .then(response => {
        if (response?.data?.status == 'ok') {
          alert(response?.data?.message);
          setBtnStatus('collect');
          navigation.goBack();
        } else {
          alert(response?.data?.message);
        }
      })
      .catch(error => {
        console.log(error, 'error');
      });
  };

  const handlegetDsitance = async () => {
    // let data = await helper.getCurrentLocation();
    let data = await helper.checkLocation();
    if (data == 'granted') {
      Geolocation.getCurrentPosition(
        //Will give you the current location
        position => {
          let latitude = position?.coords.latitude;
          let longitude = position?.coords.longitude;
          setCurrentLocation({
            latitude: latitude,
            longitude: longitude,
          });
        },
      );
    }
    error => {
      console.log(error, 'errorerrorerrorerror');
    },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000,
      };
  };

  console.log(currentLoaction, 'kshkskhkhs');

  console.log(orderData.orderCode, 'CODEEEEEEEEEEEEEEEEEEEEEE');

  const handelgetDeliveryCharges = () => {
    getPerKmCharges()
      .then(response => {
        if (response?.data?.status == 'ok') {
          // console.log(response?.data,"response=====>");
          let data = response?.data?.data?.charges;
          let charges = data * orderData?.customerDistance;
          // console.log(orderData?.customerDistance,"jdkjejdkd");
          setDeliveryCharges(charges);
        } else {
          console.log(response?.ata, 'error=====>');
        }
      })
      .catch(error => {
        console.log(error, 'error');
      });
  };

  const handleOnpressDeliverOrder = () => {
    // if (otpCode == '') {
    //   alert('Please fill otp code in field');
    // }
    ref.current.isVisible();
  };
  // console.log( orderData?.orderCode,"statussssssssss");
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <Header goBack text="Order Details" />
      <ScrollView>
        <View style={{marginHorizontal: width(2)}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: width(3),
            }}>
            <Image
              style={detailStyle.userLogo}
              source={{
                uri: orderData?.merchantDetails?.merchantImage,
              }}
            />
          </View>

          <View style={detailStyle.detailContainer}>
            <Text style={detailStyle.detailTitle}>Restaurant Name:</Text>
            <Text style={detailStyle.detailValue}>
              {orderData?.merchantDetails?.name}
            </Text>
          </View>

          <View style={detailStyle.summaryContainer1}>
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  width: width(90),
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={detailStyle.userTitle}>Customer Details</Text>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('MapScreen', {
                      orderData: orderData,
                      currentLoaction: currentLoaction,
                    })
                  }>
                  <View
                    style={{
                      paddingVertical: width(3),
                      paddingHorizontal: width(2),
                      borderRadius: 5,
                      backgroundColor: colors.orangeColor,
                    }}>
                    <Text style={{color: 'white'}}>View Route</Text>
                  </View>
                </TouchableOpacity>
              </View>
              <Text style={{color: colors.gray4}}>
                {orderData?.userDetails?.name}
              </Text>
              <Text style={{color: colors.gray4}}>
                {orderData?.userDetails?.phone}
              </Text>
              <Text style={{color: colors.gray4}}>{orderData?.address}</Text>
            </View>

            <View>
              <Text style={detailStyle.userTitle}>Merchant Details</Text>
              <Text style={{color: colors.gray4}}>
                Order Id : #{orderData?.orderId}
              </Text>
              <Text style={{color: colors.gray4}}>
                {orderData?.merchantDetails?.name}
              </Text>
              <Text style={{color: colors.gray4}}>
                {orderData?.merchantDetails?.phoneNumber}
              </Text>
              <Text style={{color: colors.gray4}}>
                {orderData?.merchantDetails?.address}
              </Text>
            </View>
          </View>
          <View style={detailStyle.summaryContainer}>
            <Text style={detailStyle.userTitle}>Order Summary</Text>
            {orderData?.order?.map((item, ind) => {
              return (
                <>
                  <View style={detailStyle.innerSumContainer}>
                    <Text style={detailStyle.detailTitle}>
                      {item?.selectedQty} x {item?.name}
                    </Text>
                    {/* <Text style={detailStyle.detailValue}>Rs.{orderData?.totalBill}</Text> */}
                  </View>
                </>
              );
            })}
            <View style={detailStyle.divider}></View>
            <View style={detailStyle.innerSumContainer}>
              <Text style={detailStyle.detailTitle}>Delivery Fee</Text>
              <Text style={detailStyle.detailValue}>
                £{orderData?.deliveryCharges}
              </Text>
            </View>
            {/* <View style={detailStyle.innerSumContainer}>
              <Text style={detailStyle.detailTitle}>Total Bill</Text>
              <Text style={detailStyle.detailValue}>
                £{orderData?.totalBill}
              </Text>
            </View> */}
            {/* <View style={detailStyle.innerSumContainer}>
                        <Text style={detailStyle.detailTitle}>Discount</Text>
                        <Text style={detailStyle.detailValue}>{orderData?.discount}%</Text>
                    </View> */}
          </View>
        </View>
        {orderData?.deliveryStatus === 'Collected' && (
          <View style={{marginTop: width(5)}}>
            <Text style={{paddingHorizontal: width(2), color: colors.gray4}}>
              Otp Code
            </Text>
            <View
              style={{
                borderWidth: 0.5,
                borderColor: colors.black,
                marginHorizontal: width(2),
                marginVertical: width(2),
                borderRadius: 8,
              }}>
              <TextInput
                style={{margin: width(2), color: colors.black}}
                placeholder="Enter Otp code"
                value={otpCode}
                keyboardType="numeric"
                placeholderTextColor={colors.gray4}
                onChangeText={newText => setOtpCode(newText)}
              />
            </View>
          </View>
        )}
      </ScrollView>
      {type != 'History' && (
        <View style={{justifyContent: 'flex-end'}}>
          {orderData?.deliveryStatus === 'Pending' ? (
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                onPress={() => handleOrderStatus(true, 'Confirmed')}
                style={{
                  width: '90%',
                  marginTop: width(1),
                  marginBottom: width(5),
                }}>
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    borderRadius: 8,
                    backgroundColor: colors.orangeColor,
                  }}>
                  <Text
                    style={{
                      color: colors.white,
                      paddingVertical: width(4),
                      fontWeight: 'bold',
                      fontSize: 16,
                    }}>
                    Confirm Order
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          ) : orderData?.deliveryStatus === 'Confirmed' ? (
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                onPress={() => handleOrderStatus(true, 'Collected')}
                style={{
                  width: '90%',
                  marginTop: width(1),
                  marginBottom: width(5),
                }}>
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    borderRadius: 8,
                    backgroundColor: colors.orangeColor,
                  }}>
                  <Text
                    style={{
                      color: colors.white,
                      paddingVertical: width(4),
                      fontWeight: 'bold',
                      fontSize: 16,
                    }}>
                    Collect Order
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          ) : orderData?.deliveryStatus == 'Collected' ? (
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                onPress={handleOnpressDeliverOrder}
                style={{
                  width: '90%',
                  marginTop: width(1),
                  marginBottom: width(5),
                }}>
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    backgroundColor: colors.orangeColor,
                    borderRadius: 8,
                  }}>
                  <Text
                    style={{
                      color: colors.white,
                      paddingVertical: width(4),
                      fontWeight: 'bold',
                      fontSize: 16,
                    }}>
                    Deliver Order
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      )}

      <OrderVideoModal
        ref={ref}
        setVideoUri={setVideoUri}
        handleOrderStatus={handleOrderStatus}
      />
    </SafeAreaView>
  );
};

const detailStyle = StyleSheet.create({
  userLogo: {
    borderWidth: width(1),
    width: width(22),
    height: width(22),
    borderRadius: width(15),
  },

  detailContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: width(5),
  },
  detailTitle: {
    fontWeight: '300',
    color: colors.grey2,
    fontSize: 13,
  },
  detailValue: {
    fontWeight: '300',
    color: colors.black,
    fontWeight: '500',
    fontSize: 12,
  },
  userTitle: {
    fontWeight: '300',
    color: colors.black,
    fontWeight: '700',
    fontSize: 16,
    marginVertical: width(4),
  },

  summaryContainer: {
    paddingVertical: width(3),
    paddingHorizontal: width(3),
    borderRadius: 10,
    backgroundColor: colors.white,
    elevation: 5,

    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginBottom: width(5),
  },
  summaryContainer1: {
    paddingVertical: width(3),
    paddingHorizontal: width(3),
    borderRadius: 10,
    backgroundColor: colors.white,
    elevation: 5,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginBottom: width(5),
  },
  innerSumContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  divider: {
    height: 1,
    width: width(90),
    marginVertical: width(2),
    backgroundColor: '#dddddd',
  },
});

export default OrderDetails;
