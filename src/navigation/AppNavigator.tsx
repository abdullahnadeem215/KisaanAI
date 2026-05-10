import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from '../screens/HomeScreen';
import ResultScreen from '../screens/ResultScreen';
import AlertsScreen from '../screens/AlertsScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { Colors } from '../utils/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="Result" component={ResultScreen} />
    </Stack.Navigator>
  );
}

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'گھر') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'الرٹ') {
            iconName = focused ? 'bell' : 'bell-outline';
          } else if (route.name === 'تاریخ') {
            iconName = focused ? 'clock' : 'clock-outline';
          } else if (route.name === 'ترتیبات') {
            iconName = focused ? 'cog' : 'cog-outline';
          }

          return <Icon name={iconName!} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textTertiary,
        tabBarStyle: {
          height: 60,
          paddingBottom: 10,
          paddingTop: 5,
          backgroundColor: '#FFF',
          borderTopWidth: 1,
          borderTopColor: Colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      })}
    >
      <Tab.Screen name="گھر" component={HomeStack} />
      <Tab.Screen name="الرٹ" component={AlertsScreen} options={{ tabBarBadge: 3 }} />
      <Tab.Screen name="تاریخ" component={HistoryScreen} />
      <Tab.Screen name="ترتیبات" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;
