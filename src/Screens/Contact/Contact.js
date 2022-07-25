import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import { Colors } from '../../theme/color';

const { height, width } = Dimensions.get('window');
const Contact = props => {
  const navigation = props.navigation;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.PRIMARY_1} barStyle="light-content" />
      <View
        style={styles.searchbg}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Image
            style={{
              width: width * 0.127,
              height: height * 0.0733,
            }}
            source={require('../../assets/icons/blackmenu.png')}
          />
        </TouchableOpacity>
        <Image
          style={{
            width: width * 0.115,
            height: height * 0.061,
            marginLeft: width * 0.04,
            marginTop: 5,
          }}
          source={require('../../assets/icons/minilogo.png')}
        />
        <Image
          style={{
            width: width * 0.115,
            height: height * 0.061,
            marginLeft: width * 0.04,
            marginTop: 5,
          }}
          source={require('../../assets/icons/off.png')}
        />

      </View>
      <ScrollView>
        <View
          style={{
            paddingHorizontal: width * 0.047,
            top: height * 0.015,
          }}>
          <Text
            style={{
              color: Colors.PRIMARY_1,
              fontSize: 22,
            }}>
            Contact Us
          </Text>
        </View>
        <View
          style={{
            paddingHorizontal: width * 0.047,
            top: height * 0.03,
          }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: Colors.BLACK_TEXT_COLOR }}>Contact Me Now</Text>

          <Text style={{ fontSize: 18, marginBottom: height * 0.02, color: Colors.BLACK_TEXT_COLOR }}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
          </Text>
          <Text style={{ fontSize: 18, fontWeight: 'bold',  color: Colors.BLACK_TEXT_COLOR }}>Address </Text>

          <Text style={{ fontSize: 18, height: 130 , color: Colors.BLACK_TEXT_COLOR}}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
          </Text>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: Colors.BLACK_TEXT_COLOR }}>
            Mobile Number & Email
          </Text>

          <Text style={{ fontSize: 18, height: 90, width: 190 , color: Colors.BLACK_TEXT_COLOR}}>
            India: +91 1234567890
            Other: 123456789067
            Mail: abcd@gmail.com
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default Contact;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchbg: {
    backgroundColor: '#fff',
    height: height * 0.105,
    paddingTop: height * 0.0145,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15
  },

  home_top_text: {
    fontSize: 18,
    color: 'white',
    top: height * 0.012,
    marginHorizontal: width * 0.05,
  },

});

