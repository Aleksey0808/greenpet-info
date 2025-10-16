import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { navigationRef, replace } from './navigationRef';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GameProvider } from "./src/context/GameContext"; 
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddPetScreen from './src/screens/AddPetScreen';
import AddHealsScreen from './src/screens/AddHealsScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import InfoScreen from './src/screens/InfoScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createStackNavigator();

export default function App() {

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
  
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };
  
    Linking.getInitialURL().then(handleDeepLink);
  
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });
  
    return () => subscription.remove();
  }, []);
  
  return (
    <FontProvider>
    <GameProvider>
    <NavigationContainer ref={navigationRef}>
        <StatusBar 
              barStyle="light-content" 
              backgroundColor="transparent" 
              translucent 
            />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Preview" component={PreviewScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddPet" component={AddPetScreen} />
        <Stack.Screen name="AddHeals" component={AddHealsScreen} />
        <Stack.Screen name="Category" component={CategoryScreen} />
        <Stack.Screen name="Info" component={InfoScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </GameProvider>
    </FontProvider>
  );
}
