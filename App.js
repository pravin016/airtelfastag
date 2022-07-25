import React, {Component} from 'react';
import {Platform, StyleSheet, Text, View} from 'react-native';
import AppContainer from './src/navigations/Navigator';
import DrawerBar from './src/navigations/DrawerBar';

const App = props => {

    // return <AppContainer />;
    return <DrawerBar />;

}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
export default App;
