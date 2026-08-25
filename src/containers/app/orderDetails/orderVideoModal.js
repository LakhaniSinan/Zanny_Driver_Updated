import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {width} from 'react-native-dimension';
import Modal from 'react-native-modal';
import {colors} from '../../../constants';
import {launchImageLibrary} from 'react-native-image-picker';
import Video from 'react-native-video';
import {helper} from '../../../helper/index';

const OrderVideoModal = forwardRef(({handleOrderStatus}, ref) => {
  const [open, setOpen] = useState(false);
  const [video, setVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    isVisible(params) {
      setOpen(true);
    },
  }));

  const selectVideo = async () => {
    try {
      const response = await launchImageLibrary({
        mediaType: 'video',
        selectionLimit: 1,
      });
      const selectedVideo = response.assets?.[0];

      if (selectedVideo?.uri) {
        setVideo({
          uri: selectedVideo.uri,
          type: selectedVideo.type || 'video/mp4',
          fileName: selectedVideo.fileName || `video_${Date.now()}.mp4`,
        });
      }
    } catch (error) {
      console.log('Video Selection Error:', error);
    }
  };

  const uploadFunction = async () => {
    if (!video) return;

    setIsLoading(true);
    let params = {
      uri: video.uri,
      type: video.type,
      name: video.fileName,
    };

    try {
      // let videoUrl = await helper.ImageUploadService(params);
      // console.log('Uploaded Video URL:', videoUrl);

      setIsLoading(false);
      handleOrderStatus(true, 'Delivered');
      setOpen(false);
      setVideo(null);
    } catch (error) {
      setIsLoading(false);
      console.log('Upload Error:', error);
    }
  };

  return (
    <View style={{flex: 1}}>
      <Modal isVisible={open}>
        <View
          style={{
            justifyContent: 'center',
            backgroundColor: colors.white,
            padding: 20,
          }}>
          <Text
            style={{
              textAlign: 'right',
              color: colors.black,
              fontSize: 18,
              fontWeight: 'bold',
            }}
            onPress={() => setOpen(false)}>
            X
          </Text>

          {video ? (
            <View style={{alignItems: 'center', marginVertical: width(3)}}>
              <Video
                source={{uri: video.uri}}
                resizeMode="cover"
                controls={true}
                preventsDisplaySleepDuringVideoPlayback={true}
                style={styles.backgroundVideo}
              />
            </View>
          ) : null}

          {video ? (
            isLoading ? (
              <ActivityIndicator color={colors.yellow} size={'large'} />
            ) : (
              <View style={{alignItems: 'center'}}>
                <TouchableOpacity onPress={selectVideo} style={styles.button}>
                  <Text style={styles.buttonText}>Re-record Video</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={uploadFunction}
                  style={styles.button}>
                  <Text style={styles.buttonText}>Complete Order</Text>
                </TouchableOpacity>
              </View>
            )
          ) : (
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                onPress={selectVideo}
                style={styles.uploadButton}>
                <Text style={styles.buttonText}>Upload Video</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
});

const styles = StyleSheet.create({
  backgroundVideo: {
    width: '90%',
    height: width(50),
    borderRadius: 10,
  },
  button: {
    backgroundColor: colors.yellow,
    width: '90%',
    borderRadius: 8,
    marginTop: width(1),
    marginBottom: width(4),
    alignItems: 'center',
    paddingVertical: width(4),
  },
  uploadButton: {
    width: '90%',
    marginTop: width(1),
    marginBottom: width(4),
    backgroundColor: colors.orangeColor,
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: width(4),
  },
  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default OrderVideoModal;
