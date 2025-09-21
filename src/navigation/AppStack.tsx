import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from './types';
import AppTabs from './AppTabs';
import RecommendationsScreen from '@/screens/App/RecommendationsScreen';
import HabitsScreen from '@/screens/App/HabitsScreen';

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={AppTabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Recommendations"
        component={RecommendationsScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="HabitsScreen"
        component={HabitsScreen}
        options={{ headerShown: false }}
      />

      {/* Outras telas se necessário */}
    </Stack.Navigator>
  );
};

export default AppStack;