/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './src/store';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';

import { FontAwesomeIcon, type Props as FontAwesomeIconProps } from '@fortawesome/react-native-fontawesome'
import { faGoogle , faFacebook , faApple } from '@fortawesome/free-brands-svg-icons';
import { faSearch, faCalendar, faHeart, faUser, faCircle } from '@fortawesome/free-solid-svg-icons';



import { 
  LoginScreen, 
  EventsScreen, 
  FavoritesScreen, 
  SearchScreen, 
  ProfileScreen 
} from './src/screens';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="Events"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let faIcon = faCircle;
          if (route.name === 'Search') faIcon = faSearch;
          else if (route.name === 'Events') faIcon = faCalendar;
          else if (route.name === 'Favourites') faIcon = faHeart;
          else if (route.name === 'Profile') faIcon = faUser;

          return <FontAwesomeIcon icon={faIcon} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          height: 60,
          paddingBottom: 10,
        },
      })}
    >
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Favourites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const App = () => {
  return (
    <ReduxProvider store={store}>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Main" component={MainTabs} />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </ReduxProvider>
  );
};

export default App;
