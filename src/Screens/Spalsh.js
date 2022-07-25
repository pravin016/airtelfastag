import React, {useEffect} from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  NativeModules,
  Platform,
  Dimensions,
  StatusBar,
} from 'react-native';
import {
  createMaterialTopTabNavigator,
  createAppContainer,
} from 'react-navigation';
import {Colors} from '../theme/color';

const {height, width} = Dimensions.get('window');
const Splash = props => {
  const navigation = props.navigation;
  useEffect(() => {
 
    const timer = setTimeout(() => {
      navigation.navigate('Login');
    }, 4000);
    return () => clearTimeout(timer);
  });
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.PRIMARY_1} barStyle="dark-content" />

      <View style={{height: height * 0.4, bottom: height * 0.02}}>
        <View style={styles.rupiview}>
          <Image
            source={require('../assets/icons/logo.png')}
            style={{height: 350, width: 350, resizeMode: 'contain', right : 30, marginTop: 20}}
          />
          <Text style={{color: Colors.PRIMARY_1, fontSize: 50, fontWeight: '700', marginLeft: 70, marginTop: -120 }}>Fastag</Text>
        </View>
      </View>
    
  
    </SafeAreaView>
  );
};
export default Splash;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  rupiview: {
    alignSelf: 'center',
    width: '100%',
    height: '100%',
    top: 130,
    left: 55,
  },
  rupitext: {
    fontFamily: 'DMSans-Regular',
    color: 'white',
    fontSize: 60,
  },
  personalboxview: {
    alignSelf: 'center',
  },
  personaltext: {
    fontFamily: 'DMSans-Regular',
    color: '#407BFF',
    fontSize: 17,
  },
});
