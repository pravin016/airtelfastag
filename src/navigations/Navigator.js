import React, { Component } from 'react';
import {
  NavigationContainer,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Home from '../Screens/Home';
// import BottomNavigation from '../navigations/BottomNavigation';
import Splash from '../Screens/Spalsh';
import Login from '../Screens/Users/Login';
// import SidebarMenu from '../Screens/SidebarMenu';
import Contact from '../Screens/Contact/Contact';
import SearchUser from '../Screens/ManageUser/SearchUser';
import CreateUserEmployee from '../Screens/ManageUser/CreateUserEmployee';
import UserEmployee from '../Screens/ManageUser/UserEmployee';
import CreateUserPromoter from '../Screens/ManageUser/CreateUserPromoter';
import UserPromoter from '../Screens/ManageUser/UserPromoter';
import ProductOperationTransferList from '../Screens/ProductOperation/ProductOperationTransferList';
import CreateProductOperation from '../Screens/ProductOperation/CreateProductOperation';

const Stack = createStackNavigator();
function Navigator({ navigation }) {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SearchUser"
        component={SearchUser}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CreateUserEmployee"
        component={CreateUserEmployee}
        options={{ headerShown: false }}
      />
       <Stack.Screen
        name="CreateUserPromoter"
        component={CreateUserPromoter}
        options={{ headerShown: false }}
      />
       <Stack.Screen
        name="UserEmployee"
        component={UserEmployee}
        options={{ headerShown: false }}
      />
       <Stack.Screen
        name="UserPromoter"
        component={UserPromoter}
        options={{ headerShown: false }}
      />
        <Stack.Screen
        name="ProductOperationTransferList"
        component={ProductOperationTransferList}
        options={{ headerShown: false }}
      />
       <Stack.Screen
        name="CreateProductOperation"
        component={CreateProductOperation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Splash"
        component={Splash}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />
      {/* <Stack.Screen
        name="SidebarMenu"
        component={SidebarMenu}
        options={{headerShown: false}}
      /> */}
  
      <Stack.Screen
        name="Contact"
        component={Contact}
        options={{ headerShown: false }}
      />
      {/* <Stack.Screen
        name="Home"
        component={BottomNavigation}
        options={{headerShown: false}}
      /> */}
   
    </Stack.Navigator>
  );
}

function AppContainer() {
  return (
    // <NavigationContainer>
    <Navigator />
    // </NavigationContainer>
  );
}

export default AppContainer;
