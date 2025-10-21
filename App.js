import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {Image, SafeAreaView} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {Provider} from 'react-redux';
import ConfirmationModal from './src/components/confirmationModal';
import {constants} from './src/constants';
import {helper} from './src/helper';
import Navigation from './src/navigation';
import store from './src/redux/index';
import {updateDriverLoaction} from './src/services/orders';

const App = () => {
  const [termsAccepted, setTermsAccepted] = useState(null);
  const [isloading, setIsLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    getTerms();
    setTimeout(() => {
      setShowSplash(false);
      setIsLoading(false);
    }, 3000);
  }, []);

  useEffect(() => {
    setInterval(() => {
      handleUpdateDriverLoaction();
    }, 10000);
  });

  const handleUpdateDriverLoaction = async () => {
    let userdata = await AsyncStorage.getItem('user');
    userdata = JSON.parse(userdata);
    if (userdata !== null) {
      let data = await AsyncStorage.getItem('user');
      data = JSON.parse(data);
      let permission = await helper.checkLocation();
      if (permission == 'granted') {
        Geolocation.getCurrentPosition(
          //Will give you the current location
          position => {
            let latitude = position?.coords.latitude;
            let longitude = position?.coords.longitude;
            let payload = {
              latitude,
              longitude,
              driverId: data._id,
            };
            updateDriverLoaction(payload)
              .then(response => {
                if (response?.data?.status == 'ok') {
                  //  console.log("ok location update");
                } else {
                }
              })
              .catch(error => {});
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
    }
  };

  const getTerms = async () => {
    let data = await AsyncStorage.getItem('termsAccepted');
    console.log(data, 'datadata');
    if (data) {
      setTermsAccepted(JSON.parse(data));
    } else {
    }
  };

  // if (isloading && !termsAccepted) {
  //   return (
  //     <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
  //       <ActivityIndicator size={'large'} color={colors.yellow} />
  //     </View>
  //   );
  // }

  const handleAccepted = () => {
    setTermsAccepted(true);
  };

  return (
    <Provider store={store}>
      {/* {termsAccepted ?
        < Navigation />
        :
        <TermsAndConditions handleAccepted={handleAccepted} />
      }  */}
      {showSplash ? (
        <SafeAreaView style={{flex: 1}}>
          <Image
            source={require('./src/assets/launch_screen.png')}
            style={{height: '100%', width: '100%'}}
          />
        </SafeAreaView>
      ) : (
        <Navigation />
      )}
      <ConfirmationModal
        ref={ref => {
          constants.confirmationModal = ref;
        }}
      />
    </Provider>
  );
};

export default App;
