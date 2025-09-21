import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { AppTabParamList } from './types';
import { usePortfolioContext } from '../context/PortfolioContext';

import HomeScreen from '../screens/App/HomeScreen';
import PortfolioScreen from '../screens/App/PortifolioScreen';
import HabitsScreen from '../screens/App/HabitsScreen';
import StatsScreen from '../screens/App/StatsScreen';
import ProfileScreen from '../screens/App/ProfileScreen';

const Tab = createBottomTabNavigator<AppTabParamList>();

const AppTabs: React.FC = () => {
  const { hasCombinedPortfolio, getPortfolioComposition } = usePortfolioContext();
  const composition = getPortfolioComposition();


  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#2C2C2C',
          borderTopWidth: 1,
          borderTopColor: '#404040',
          paddingBottom: 25,
          paddingTop: 8,
          height: 75,
        },
        tabBarActiveTintColor: '#3A8DFF',
        tabBarInactiveTintColor: '#7F8C8D',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {hasCombinedPortfolio && (
        <Tab.Screen
          name="Portfolio"
          component={PortfolioScreen}
          options={{
            tabBarLabel: 'Portfólio',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="pie-chart" size={size} color={color} />
            ),
            ...(composition.length > 1 && {
              tabBarBadge: composition.length.toString(),
              tabBarBadgeStyle: {
                backgroundColor: '#3A8DFF',
                color: '#FFFFFF',
                fontSize: 10,
                fontWeight: 'bold',
              },
            }),
          }}
        />
      )}

      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          tabBarLabel: 'Conquistas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default AppTabs;