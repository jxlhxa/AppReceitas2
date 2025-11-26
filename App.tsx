import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import  { createNativeStackNavigator} from '@react-navigation/native-stack';
import Routes from '@/app/routes'
import Login from './app/screens/inicio';
import Home from './app/screens/home';

export type RootStackParamList = {
   Login: undefined;
   Home: undefined;

}

const Stack = createNativeStackNavigator <RootStackParamList>();
export default function App() {
  return  
  <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login}
        options={{headerShown: false}} />
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
