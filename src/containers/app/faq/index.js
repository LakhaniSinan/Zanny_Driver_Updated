import React, { useEffect, useState } from 'react';
import { SafeAreaView, Text, View } from 'react-native';
import { colors } from '../../../constants/index';
import { width } from 'react-native-dimension';
import { getAllFAQs } from '../../../services/profile';
import Header from '../../../components/header';
import { FlatList } from 'react-native-gesture-handler';

const Faq = () => {

  const [allFaq, setAllFaq] = useState([]);
  useEffect(() => {
    handleGetFaqs();
  }, []);
  const handleGetFaqs = () => {
    getAllFAQs()
      .then(response => {
        if (response?.data?.status == 'ok') {
          console.log(response?.data, 'responseresponse ok');
          let data = response?.data?.data;
          setAllFaq(data);
        } else {
          console.log(response?.data, 'errror');
        }
      })
      .catch(error => {
        console.log(error, 'error');
      });
  };

  return (
    <SafeAreaView style={{ flex: 1,backgroundColor:colors.white }}>
      <Header text="FAQ's" drawer={true} />
      <View>
        {allFaq.length > 0 ?
          <FlatList
            data={allFaq}
            style={{marginBottom:width(20)}}
            renderItem={({ item }) => (
              <View>
                <View
                  style={{
                    backgroundColor: colors.yellow,
                    marginHorizontal: width(2),
                    marginVertical: width(3),
                    borderRadius: 8,
                    elevation: 5
                  }}>
                  <View
                    style={{
                      paddingHorizontal: width(3),
                      paddingVertical: width(3),
                    }}>
                    <Text
                      style={{
                        color: colors.black,
                        fontWeight: '500',
                        fontSize: 16,
                      }}>
                      {item?.question}
                    </Text>
                    <Text style={{ color: colors.black, fontSize: 14 }}>
                      {item?.answer}
                    </Text>
                  </View>
                </View>
              </View>
            )}
          />
          : <Text style={{ textAlign: "center", marginTop: width(2), fontWeight: "600", fontSize: 18 }}>No Data Found</Text>}
      </View>
    </SafeAreaView>
  );
};
export default Faq;
