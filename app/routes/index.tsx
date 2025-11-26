import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from '../screens/inicio';
import Home from '../screens/home';
import Cadastro from '../screens/cadastro';

import BottomRoutes from './bottom.routes';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Cadastro: undefined;
  Perfil: undefined;
  Detalhes: undefined;
};

    const Stack = createNativeStackNavigator<RootStackParamList>();
   
    export default function Routes() {

  return (
    <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }} >
    <Stack.Screen 
      name="Login" 
      component={Login} />

      <Stack.Screen 
      name="Cadastro" 
      component={Cadastro} />

      <Stack.Screen 
      name="Home" 
      component={Home} />
    </Stack.Navigator>
    </NavigationContainer>
  );
}