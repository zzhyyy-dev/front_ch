import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './src/context';
import RootNavigator from './src/navigation/RootNavigator';
import { enableScreens } from "react-native-screens";

enableScreens();

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="light" backgroundColor="#1A1A1A" />
      <RootNavigator />
    </AppProvider>
  );
}