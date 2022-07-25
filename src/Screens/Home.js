import React from 'react';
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

// import KeyboardAwareScrollView from '@pietile-native-kit/keyboard-aware-scrollview';
import { ScrollView } from 'react-native-gesture-handler';
import { Colors } from '../theme/color';
const { height, width } = Dimensions.get('window');

const HOME = props => {
  const navigation = props.navigation;
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.PRIMARY_1} barStyle="light-content" />
      <View
        style={styles.searchbg}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Image
            style={{
              width: width * 0.11,
              height: height * 0.058,
              marginTop: 5,
            }}
            source={require('../assets/icons/profile2.png')}
          />
        </TouchableOpacity>
        <Image
          style={{
            width: width * 0.2,
            height: height * 0.1,
            marginLeft: width * 0.04,
            marginTop: height * -0.014,
          }}
          source={require('../assets/icons/minilogo.png')}
        />
        <Image
          style={{
            width: width * 0.11,
            height: height * 0.058,
            marginLeft: width * 0.04,
            marginTop: 5,
          }}
          source={require('../assets/icons/off.png')}
        />

      </View>
      <ScrollView>
        <View
          style={{
            paddingHorizontal: width * 0.022,
            backgroundColor: '#fff',
            marginTop: -4
          }}>
          <View style={{ marginBottom: 10 }}>
            <TouchableOpacity
             onPress={() => navigation.navigate('SearchUser')}
            >
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: Colors.PRIMARY_1,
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
                <View style={{ flexDirection: 'row', textAlign: 'center' }}>
                  <Image
                    style={{
                      width: width * 0.2,
                      height: height * 0.12,
                      margin: 2,
                      right: width * 0.16,
                    }}
                    source={require('../assets/icons/users.png')}
                  />
                  <Text
                    style={{
                      fontSize: 18,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.2,
                      textAlign: 'center',
                      top: height * 0.023,
                    }}>
                    Manage Users
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
            // onPress={() => props.navigation.navigate('')}
            >
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: Colors.PRIMARY_1,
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
                <View style={{ flexDirection: 'row', textAlign: 'center' }}>
                  <Image
                    style={{
                      width: width * 0.2,
                      height: height * 0.112,
                      margin: 2,
                      right: width * 0.115,
                    }}
                    source={require('../assets/icons/product.png')}
                  />
                  <Text
                    style={{
                      fontSize: 18,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.3,
                      textAlign: 'center',
                      top: height * 0.022,
                    }}>
                    Manage Products
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => props.navigation.navigate('ProductOperationTransferList')}
            >
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: Colors.PRIMARY_1,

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
                <View style={{ flexDirection: 'row', textAlign: 'center' }}>
                  <Image
                    style={{
                      width: width * 0.2,
                      height: height * 0.112,
                      margin: 2,
                      right: width * 0.115,
                    }}
                    source={require('../assets/icons/product.png')}
                  />
                  <Text
                    style={{
                      fontSize: 18,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.3,
                      textAlign: 'center',
                      top: height * 0.022,
                    }}>
                    Product Operations
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
            // onPress={() => props.navigation.navigate('HumanLibrary')}
            >
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: Colors.PRIMARY_1,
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
                <View style={{ flexDirection: 'row', textAlign: 'center' }}>
                  <Image
                    style={{
                      width: width * 0.177,
                      height: height * 0.102,
                      margin: 2,
                      right: width * 0.163,
                    }}
                    source={require('../assets/icons/unlink.png')}
                  />

                  <Text
                    style={{
                      fontSize: 18,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.2,
                      textAlign: 'center',
                      top: height * 0.022,
                    }}>
                    Unlink Fastags
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
            // onPress={() => props.navigation.navigate('HumanLibrary')}
            >
              <View
                style={{
                  width: width * 0.932,
                  height: height * 0.16,
                  backgroundColor: Colors.PRIMARY_1,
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
                <View style={{ flexDirection: 'row', textAlign: 'center' }}>
                  <Image
                    style={{
                      width: width * 0.178,
                      height: height * 0.103,
                      margin: 2,
                      right: width * 0.115,
                    }}
                    source={require('../assets/icons/report.png')}
                  />

                  <Text
                    style={{
                      fontSize: 18,
                      fontFamily: 'DMSans-Regular',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: width * 0.3,
                      textAlign: 'center',
                      top: height * 0.032,
                    }}>
                    Reports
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
    backgroundColor: '#fff',
    height: height * 0.105,
    paddingTop: height * 0.0145,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 22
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
