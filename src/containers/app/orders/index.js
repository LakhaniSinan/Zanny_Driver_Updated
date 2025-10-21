import React from 'react';
import {SafeAreaView, View, Text} from 'react-native';
import {useDispatch} from 'react-redux';
import Header from '../../../components/header';
import OrderCards from '../../../components/orderCards';
import {setUserData} from '../../../redux/slices/Login';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getAllOrdersByDriver} from '../../../services/orders';
import {useEffect} from 'react';
import {useState} from 'react';
import {helper} from '../../../helper';
import {colors} from '../../../constants';
import {useFocusEffect} from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';
import {useSelector} from 'react-redux';
import OverLayLoader from '../../../components/loader';
import messaging from '@react-native-firebase/messaging';

const Home = ({navigation}) => {
  const dispatch = useDispatch();
  const [orders, setOrders] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [distance, setDistance] = useState({});
  let user = useSelector(state => state.LoginSlice.user);
  const [driverCoords, setDriverCoords] = useState({
    longitude: 0,
    latitude: 0,
  });

  const onPressLogOut = () => {
    AsyncStorage.clear();
    dispatch(setUserData(null));
  };

  useFocusEffect(
    React.useCallback(() => {
      handlegetOrders();
      // getUserLocation();
    }, []),
  );

  useEffect(() => {
    handleNotification();
  }, []);
  // console.log(driverCoords,"driverCoordsdriverCoords");
  const handlegetOrders = async () => {
    let data = await helper.checkLocation();
    if (data == 'granted') {
      Geolocation.getCurrentPosition(
        //Will give you the current location
        position => {
          let latitude = position?.coords.latitude;
          let longitude = position?.coords.longitude;
          let payload = {
            status: 'Completed',
            isPicked: false,
            driverLatitude: latitude,
            driverLongitude: longitude,
            driverId: user._id,
          };

          setIsLoading(true);
          getAllOrdersByDriver(payload)
            .then(response => {
              console.log(response?.data?.data, 'responseresponseresponse');

              if (response?.data?.status == 'ok') {
                setIsLoading(false);
                let data = response?.data?.data.reverse();
                setOrders(data);
              } else {
                setIsLoading(false);
              }
            })
            .catch(error => {
              setIsLoading(false);
            });
        },
        error => {
          console.log(error, 'errorerrorerrorerror');
        },
        {
          enableHighAccuracy: false,
          timeout: 30000,
          maximumAge: 1000,
        },
      );
    }
  };

  const handleNotification = () => {
    if (user != null) {
      messaging()
        .getInitialNotification()
        .then(res => {
          // console.log(res, 'response=========>');
          // navigation.navigate(res?.data?.screenName);
        })
        .catch(error => {
          console.log(error, 'errror======>');
        });
    }
  };
  return (
    <>
      <OverLayLoader isloading={isLoading} />
      <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
        <Header
          handlePress={onPressLogOut}
          logout
          text={'All Orders'}
          drawer={true}
        />
        {orders?.length > 0 ? (
          <OrderCards
            orders={orders}
            type="Order"
            handlegetOrders={handlegetOrders}
            isLoading={isLoading}
          />
        ) : (
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Text style={{color: colors.black, fontWeight: '600'}}>
              No Order Found
            </Text>
          </View>
        )}
      </SafeAreaView>
    </>
  );
};

export default Home;
