import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  Dimensions,
  Pressable,
} from 'react-native';
import { Colors } from '../../theme/color';
import axios from 'axios';
import { loginAPI } from '../../util/Api';
const { width, height } = Dimensions.get('window');

const Login = props => {
  const navigation = props.navigation;
  const [Login, setLogin] = useState("");
  const [Password, setPassword] = useState("");
  const [ValidLogin, setValidLogin] = useState("");
  const [ValidPassword, setValidPassword] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const LoginApi = () => {

    if (Login == "") {
      setValidLogin("Enter the valid username")
    } else if (Password == "") {
      setValidPassword("Enter the valide password")
    }
    axios.post(`${loginAPI}`, {
      "jsonrpc": "2.0",
      "params": {
        "db": "24_june_final_DB",
        "login": Login,
        "password": Password
      }
    })
      .then(function (res) {
        console.log("res@@@@", res.data.result.uid)
        if (res.data.result.uid) {
          props.navigation.navigate('Home')
        }

      })
      .catch(function (err) {
        console.log("error%%%", err);
        // alert('Please fill Right credentials')
        setModalVisible(true)
      });
  }
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.PRIMARY_1} barStyle="dark-content" />

      <ScrollView style={{ paddingHorizontal: '3.3%', height: "100%" }}>
        <View
          style={{
            height: height * 0.1,
            bottom: height * 0.02,
            marginTop: height * 0.18,
            marginHorizontal: width * 0.32,
          }}>
          <View style={styles.rupiview}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={{ height: 100, width: 100, resizeMode: 'contain' }}
            />
          </View>
        </View>
        <View
          style={{
            paddingVertical: '3%',
            alignItems: 'center',
            paddingTop: 25,
          }}>
          <Text style={styles.signtext}>Login</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <View style={styles.input_view}>
            <TextInput
              style={styles.textinput_view}
              placeholder="Mobile Number"
              placeholderTextColor="gray"
              onChangeText={Login => setLogin(Login)}
            />
          </View>
          {/* <Text style={{ color: Colors.PRIMARY_1, fontSize: 17, marginTop: height * -0.008, marginRight: width * 0.12, width: width * 0.7 }}>{ValidLogin}</Text> */}
        </View>
        <View style={{ alignItems: 'center' }}>
          <View style={styles.input_view}>
            <TextInput
              style={styles.textinput_view}
              placeholder="Password"
              placeholderTextColor="gray"
              onChangeText={Password => setPassword(Password)}
            />
          </View>
          {/* <Text style={{ color: Colors.PRIMARY_1, fontSize: 17, marginTop: height * -0.008, marginRight: width * 0.12, width: width * 0.7 }}>{ValidPassword}</Text> */}

        </View>
        <TouchableOpacity
        // onPress={() => navigation.navigate('')}
        >
          <Text style={styles.signupText_1}>Change Password</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={LoginApi}
          style={styles.lowerbox}
        >
          <Text style={styles.logtext}>Login</Text>

        </TouchableOpacity>

      </ScrollView>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalView}>
          <Text style={styles.modalText}>Please Fill The Right Credentials</Text>
          <Pressable
            style={[styles.button, styles.buttonClose]}
            onPress={() => setModalVisible(!modalVisible)}
          >
            <Text style={styles.modalbtn_text}>Ok</Text>
          </Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
  // }
};
export default Login;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalbtn_text: {
    textAlign: 'center',
    color: 'white',
    fontFamily: 'DMSans-Regular',
    fontSize: 20,
    padding: 8,
  },
  buttonClose: {
    height: height * 0.062,
    width: '30%',
    backgroundColor: Colors.BUTTON_COLOR,
    borderRadius: 12,
    marginTop: height * 0.024,
  },
  modalText: {
    marginBottom: 10,
    marginTop: height * 0.02,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 19,
    color: 'black',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 1,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    top: 200,
    height: height * 0.25,
  },
  signtext: {
    fontFamily: 'DMSans-Regular',
    fontWeight: 'bold',
    fontSize: 22,
    color: 'black',
  },
  continuetext: {
    fontFamily: 'DMSans-Regular',
    color: 'grey',
    fontSize: 17,
  },
  input_view: {
    width: '100%',
    paddingVertical: '1.9%',
    color: 'black',
  },
  textinput_view: {
    height: height * 0.07,
    width: '100%',
    borderWidth: 1.5,
    borderRadius: 12,
    color: 'black',
    padding: 8,
    backgroundColor: '#fff',
    borderColor: Colors.PRIMARY_1,
    color: 'black',
    justifyContent: 'space-between',
    paddingLeft: 30,
    fontSize: 15
  },

  sugnview: {
    marginVertical: '3%',
    width: '90%',
    flexDirection: 'row',
    // alignSelf: 'center',
    alignItems: 'flex-end',
    marginVertical: height * 0.045,
    marginHorizontal: width * 0.19,
    // justifyContent: 'space-between',
  },
  signupText_1: {
    fontFamily: 'DMSans-Regular',
    color: 'black',
    fontSize: 15,
    fontWeight: "500",
    marginLeft: 205,
  },

  lowerbox: {
    height: height * 0.07,
    width: '100%',
    backgroundColor: Colors.BUTTON_COLOR,
    alignSelf: 'center',
    borderRadius: 10,
    marginTop: 68,
    bottom: 40,
  },
  logtext: {
    textAlign: 'center',
    color: 'white',
    fontFamily: 'DMSans-Regular',
    fontSize: 20,
    top: 12,
  },
  linearGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    height: 200,
    width: 350,
  },
});
