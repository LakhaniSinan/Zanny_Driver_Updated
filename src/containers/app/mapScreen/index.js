import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import React from 'react';
import {StyleSheet, View, Text, SafeAreaView, Image} from 'react-native';
import Header from '../../../components/header';
import {height, width} from 'react-native-dimension';
import MapViewDirections from 'react-native-maps-directions';
import {colors} from '../../../constants';
import driver from '../../../assets/driver.png';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:colors.white
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

const MapScreen = ({route}) => {
  const {orderData, currentLoaction} = route?.params;
  // console.log(orderData?.latitude, 'Alll orderrrrrrr');
  // console.log(currentLoaction, 'Curreenttttttttttt');

  const origin = {
    latitude: currentLoaction?.latitude,
    longitude: currentLoaction?.longitude,
  };
  const customer = {
    latitude: parseFloat(orderData?.latitude),
    longitude: parseFloat(orderData?.longitude),
  };
  const merchnat = {
    latitude: parseFloat(orderData?.merchantDetails?.latitude),
    longitude: parseFloat(orderData?.merchantDetails?.longitude),
  };
  const GOOGLE_MAPS_APIKEY = 'AIzaSyDgm3VBE9YF9fIYqHU6Cue4OfJBtJBlxj4';
  console.log(typeof customer.latitude, 'Salman');
  return (
    <SafeAreaView style={styles.container}>
      <Header goBack text="Route" />
      <MapView
        provider={PROVIDER_GOOGLE}
        // annotations={markers}
        style={{flex: 1, width: null}}
        region={{
          latitude: 24.88406,
          longitude: 67.034556,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        }}>
        <Marker
          coordinate={origin}
          pinColor={colors.yellow}
          title={'My Loaction'}
        />
        {orderData?.deliveryStatus == 'Confirmed' ||
        orderData?.deliveryStatus == 'Pending' ? (
          <Marker
            coordinate={merchnat}
            pinColor={colors.pinkColor}
            title={'Merchant Location'}
          />
        ) : null}
        {orderData?.deliveryStatus == 'Collected' ? (
          <Marker
            coordinate={customer}
            pinColor={colors.red}
            title={'Delivery Location'}
          />
        ) : null}

        {orderData?.deliveryStatus == 'Collected' ? (
          <MapViewDirections
            origin={origin}
            destination={customer}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeColor={colors.pinkColor}
            strokeWidth={3}
          />
        ) : null}

        {orderData?.deliveryStatus == 'Confirmed' ||
        orderData?.deliveryStatus == 'Pending' ? (
          <MapViewDirections
            origin={origin}
            destination={merchnat}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeColor={colors.green}
            strokeWidth={3}
          />
        ) : null}
      </MapView>
    </SafeAreaView>
  );
};

export default MapScreen;
