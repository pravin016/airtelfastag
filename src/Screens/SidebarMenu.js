// import React, {useState, useEffect} from 'react';
// import {Dimensions, StyleSheet, Text, SafeAreaView} from 'react-native';
// const {height, width} = Dimensions.get('window');

// const SidebarMenu = props => {
//   const navigation = props.navigation;

//   return (
//     <SafeAreaView style={styles.Drawerstyle}>
//       <Text>udyhfiud</Text>
//     </SafeAreaView>
//   );
// };
// export default SidebarMenu;
// const styles = StyleSheet.create({
//   Drawerstyle: {
//     flex: 1,
//     backgroundColor: 'white',
//     height: height,
//   },
// });
import React, { useState, useEffect } from 'react';
import {
  Linking,
  Dimensions,
  StyleSheet,
  View,
  Text,
  Image,
  SafeAreaView,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Avatar } from 'react-native-elements';
const { height, width } = Dimensions.get('window');
import { List } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../theme/color';

const SidebarMenufirst = 'SidebarMenu';
// import AsyncStorage from "@react-native-async-storage/async-storage";

const SidebarMenu = props => {
  const navigation = props.navigation;
  const [expanded, setExpanded] = useState(false);
  const handlePress = () => setExpanded(!expanded);
  const [expanded1, setExpanded1] = useState(false);
  const handlePress1 = () => setExpanded1(!expanded1);
  //   useEffect(() => {
  //    ss()
  //   });
  //   const ss=async()=>{
  //     const users = await AsyncStorage.getItem('users')
  //     console.log('dsa...',users)
  //   }
  //  const  logout =async()=>{
  //     const users = await AsyncStorage.removeItem('users')
  //   console.log('removeItem',users)
  //   }
  const logout = () => {
    props.navigation.navigate('Login')
  }
  return (
    <SafeAreaView style={styles.Drawerstyle}>
      <View style={{}}>
        <View

          style={styles.topbox}>
          <TouchableOpacity onPress={() => navigation.closeDrawer()}>
            <Image
              source={require('../assets/icons/back.png')}
              style={{
                height: height * 0.04,
                width: width * 0.09,
                marginLeft: width * 0.02,
                marginTop: height * 0.02,
              }}
            />
          </TouchableOpacity>
          <Avatar
            rounded
            style={{
              height: height * 0.083,
              width: width * 0.143,
              marginLeft: width * 0.03,
              marginTop: height * 0.03,
            }}
            source={require('../assets/icons/profile.png')}
          />
          <Text
            style={{
              marginLeft: width * -0.2,
              marginTop: height * 0.13,
              color: 'white',
              fontSize: 22,
              fontWeight: 'bold',
            }}>
            XYZ Name
          </Text>
        </View>
      </View>
      <ScrollView>
        <View>
          <TouchableOpacity
          //  onPress={() => navigation.navigate()}
          >
            <Text style={styles.boxView_2}>My Profile</Text>
          </TouchableOpacity>
          <View
            style={{ borderBottomColor: 'grey', borderBottomWidth: 2 }}></View>
          <TouchableOpacity
            onPress={() => navigation.navigate('SearchUser')}>
            <Text style={styles.boxView_2}>Manage Users</Text>
          </TouchableOpacity>
          <View
            style={{ borderBottomColor: 'grey', borderBottomWidth: 2 }}></View>
          <TouchableOpacity onPress={() => navigation.navigate('ProductOperationTransferList')}>
            <Text style={styles.boxView_2}>Products Operations</Text>
          </TouchableOpacity>

          <View
            style={{
              borderBottomColor: 'grey',
              borderBottomWidth: 2,
              bottom: 3,
            }}></View>
          <View style={{ bottom: 5 }}>
            <TouchableOpacity onPress={() => navigation.navigate('Contact')}>
              <Text style={styles.boxView_2}>Contact Us</Text>
            </TouchableOpacity>
            <View
              style={{ borderBottomColor: 'grey', borderBottomWidth: 2 }}></View>

            <View>
              <Pressable onPress={() => logout()}>
                <Text style={styles.boxView_2}>Logout</Text>
                <Image
                  style={{
                    width: '10%',
                    height: height * 0.28,
                    position: 'absolute',
                    bottom: -75,
                    left: 220,
                    resizeMode: 'contain',
                  }}
                  source={require('../assets/icons/chat.png')}
                />
              </Pressable>
            </View>
            <View
              style={{ borderBottomColor: 'grey', borderBottomWidth: 2 }}></View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default SidebarMenu;
const styles = StyleSheet.create({
  Drawerstyle: {
    flex: 1,
    backgroundColor: 'white',
    height: height,
  },
  topbox: {
    height: height * 0.2,
    flexDirection: 'row',
    backgroundColor: Colors.PRIMARY_1
  },
  boxView_2: {
    height: height * 0.078,
    color: 'black',
    fontSize: 16,
    textAlign: 'left',
    paddingTop: 18,
    paddingLeft: 15,
    fontFamily: 'DMSans-Regular',
  },
});
