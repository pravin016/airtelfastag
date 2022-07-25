import React from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  NativeModules,
  Platform,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';

// import KeyboardAwareScrollView from '@pietile-native-kit/keyboard-aware-scrollview';
import {ScrollView} from 'react-native-gesture-handler';
import {SliderBox} from 'react-native-image-slider-box';
import {Colors} from '../theme/color';
import LinearGradient from 'react-native-linear-gradient';
import {Searchbar} from 'react-native-paper';
const {height, width} = Dimensions.get('window');

const HOME = props => {
  const navigation = props.navigation;
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.PRIMARY_1} barStyle="light-content" />
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        //  locations={[0, 1.0]}
        colors={['#23adba', '#9d1892']}
        style={styles.searchbg}>
        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Image
              style={{
                width: width * 0.16,
                height: height * 0.057,
                marginLeft: width * 0.01,
              }}
              source={require('../assets/icons/whitemenu.png')}
            />
          </TouchableOpacity>
          <Text style={styles.home_top_text}>Welcome to the Manodayam</Text>
        </View>
        <Searchbar
          icon={({size, color}) => (
            <Image
              source={require('../assets/icons/search.png')}
              style={{width: 24, height: 24, tintColor: 'gray'}}
            />
          )}
          placeholder="Search here"
          style={styles.search}
          // onChangeText={onChangeSearch}
          // value={searchQuery}
        />
      </LinearGradient>
      <ScrollView>
        <View></View>
        <View
          style={{
            paddingHorizontal: width * 0.022,
            top: height * 0.015,
          }}>
          <View>
            <TouchableOpacity onPress={() => navigation.navigate('Shakthi')}>
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: '#B0DAD1',
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                  shadowColor: 'gray',
                  shadowOffset: {
                    width: 0,
                    height: 2,
                  },
                  shadowOpacity: 0,
                  shadowRadius: 4,
                  elevation: 10,
                  borderRadius: 10,
                }}>
                <View style={{flexDirection: 'row', textAlign: 'center'}}>
                  <Image
                    style={{
                      width: width * 0.26,
                      height: height * 0.16,
                      margin: 2,
                      right: width * 0.125,
                    }}
                    source={require('../assets/icons/logo.png')}
                  />
                  <Text
                    style={{
                      fontSize: 17,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.3,
                      textAlign: 'center',
                      top: height * 0.04,
                    }}>
                    Ready To Move Your Shakthi (OTT)
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => props.navigation.navigate('DoctorList')}>
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: '#BBD2C5',
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                  shadowColor: 'gray',
                  shadowOffset: {
                    width: 0,
                    height: 2,
                  },
                  shadowOpacity: 0,
                  shadowRadius: 4,
                  elevation: 10,
                  borderRadius: 10,
                }}>
                <View style={{flexDirection: 'row', textAlign: 'center'}}>
                  <Image
                    style={{
                      width: width * 0.23,
                      height: height * 0.119,
                      margin: 2,
                      right: width * 0.115,
                    }}
                    source={require('../assets/icons/logo.png')}
                  />
                  <Text
                    style={{
                      fontSize: 17,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.3,
                      textAlign: 'center',
                      top: height * 0.04,
                    }}>
                    Consult with Doctor
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => props.navigation.navigate('SupportNetwork')}>
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: '#86A8C7',

                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                  shadowColor: 'gray',
                  shadowOffset: {
                    width: 0,
                    height: 2,
                  },
                  shadowOpacity: 0,
                  shadowRadius: 4,
                  elevation: 10,
                  borderRadius: 10,
                }}>
                <View style={{flexDirection: 'row', textAlign: 'center'}}>
                  <Image
                    style={{
                      width: width * 0.22,
                      height: height * 0.118,
                      margin: 2,
                      right: width * 0.115,
                    }}
                    source={require('../assets/icons/support.png')}
                  />
                  <Text
                    style={{
                      fontSize: 17,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.3,
                      textAlign: 'center',
                      top: height * 0.04,
                    }}>
                    Your Support Network
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => props.navigation.navigate('HumanLibrary')}>
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: '#ACB6E5',
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                  shadowColor: 'gray',
                  shadowOffset: {
                    width: 0,
                    height: 2,
                  },
                  shadowOpacity: 0,
                  shadowRadius: 4,
                  elevation: 10,
                  borderRadius: 10,
                }}>
                <View style={{flexDirection: 'row', textAlign: 'center'}}>
                  <Image
                    style={{
                      width: width * 0.225,
                      height: height * 0.1175,
                      margin: 2,
                      right: width * 0.115,
                    }}
                    source={require('../assets/icons/logo.png')}
                  />

                  <Text
                    style={{
                      fontSize: 17,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.3,
                      textAlign: 'center',
                      top: height * 0.04,
                    }}>
                    Digital Human Library
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default HOME;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C9D6FG',
  },
  searchbg: {
    backgroundColor: Colors.PRIMARY_1,
    height: height * 0.153,
    paddingTop: height * 0.01,
  },
  search: {
    height: height * 0.06,
    width: width * 0.95,
    borderRadius: 12,
    marginHorizontal: width * 0.024,
    top: height * 0.016,
  },
  home_top_text: {
    fontSize: 18,
    color: 'white',
    top: height * 0.012,
    marginHorizontal: width * 0.05,
  },
});
