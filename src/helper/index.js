import {check, PERMISSIONS, request} from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import {Linking, Platform} from 'react-native';
import Geocoder from 'react-native-geocoding';
import {constants} from '../constants';
import axios from 'axios';

export const helper = {
  async getCurrentLocation() {
    Geolocation.getCurrentPosition(
      //Will give you the current location
      position => {
        // console.log(position, "POSSS");
        return position;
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
  },

  async checkLocation() {
    console.log('CALEd');
    if (Platform.OS == 'android') {
      return await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION).then(
        async status => {
          if (status == 'granted') {
            return 'granted';
          } else if (status == 'denied') {
            console.log('DENIED');
            let result = await request(
              PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
            );
            console.log(result, 'resultresultresult');
            if (result === 'granted') {
              return 'granted';
            } else if (result == 'blocked') {
              constants?.confirmationModal.isVisible({
                message:
                  'Please turn On your Location from settings in order to get Orders Near You',
                NegText: 'Later',
                PosText: 'Open Settings',
                PosPress: () => Linking.openSettings(),
              });
            } else {
              request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
            }
          } else if (status == 'blocked') {
            console.log('BLOCKED');
            return 'blocked';
          } else {
            request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
          }
        },
      );
    } else {
      return await check(
        parseInt(Platform.Version, 10) < 13
          ? PERMISSIONS.IOS.LOCATION_ALWAYS
          : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      ).then(async status => {
        console.log(status, 'STATUS_IOS');
        if (status == 'granted') {
          return 'granted';
        } else if (status == 'denied') {
          console.log('DENIED');
          let result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
          console.log(result, 'resultresultresult');
          if (result === 'granted') {
            return 'granted';
          } else if (result == 'blocked') {
            alert('Please allow location to get nearby orders');
            // request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
            // constants?.confirmationModal.isVisible({
            //   message:
            //     'Please turn On your Location from settings in order to get orders',
            //   NegText: 'Later',
            //   PosText: 'Open Settings',
            //   PosPress: () => Linking.openSettings(),
            // });
          } else {
            request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
          }
        } else if (status == 'blocked') {
          console.log('BLOCKED');
          alert('Please allow location to get nearby orders');
          // constants?.confirmationModal.isVisible({
          //   message:
          //     'Please turn On your Location from settings in order to get orders',
          //   NegText: 'Later',
          //   PosText: 'Open Settings',
          //   PosPress: () => Linking.openSettings(),
          // });
          return 'blocked';
        } else {
          request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        }
      });
    }
  },

  async getLocationAddress(lat, long) {
    return new Promise((resolve, reject) => {
      Geocoder.init('AIzaSyDgm3VBE9YF9fIYqHU6Cue4OfJBtJBlxj4');
      Geocoder.from(lat, long)
        .then(json => resolve(json))
        .catch(error => reject(error));
    });
  },

  async ImageUploadService(file, fileType = 'image') {
    const form = new FormData();
    form.append('file', file);
    form.append('upload_preset', 'znuys2j4');
    form.append('cloud_name', 'dcmawlfn2');

    // Agar fileType 'video' hai toh video upload kare
    const uploadUrl =
      fileType === 'video'
        ? 'https://api.cloudinary.com/v1_1/dcmawlfn2/video/upload'
        : 'https://api.cloudinary.com/v1_1/dcmawlfn2/image/upload';

    return new Promise((resolve, reject) => {
      axios
        .post(uploadUrl, form, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
        .then(response => {
          if (response.status === 200 || response.status === 201) {
            resolve(response.data.secure_url);
          } else {
            reject('Media upload failed.');
          }
        })
        .catch(error => {
          reject(`Media upload failed: ${error.message}`);
        });
    });
  },
};
