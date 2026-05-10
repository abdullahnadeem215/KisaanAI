import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { setupNotificationChannel } from './src/services/notificationService';
import { requestNotificationPermission } from './src/services/notificationService';
import { requestLocationPermission } from './src/services/locationService';
import { registerBackgroundAlertTask } from './src/services/backgroundTaskService';
import Toast from 'react-native-toast-message';

export default function App() {
  useEffect(() => {
    async function init() {
      try {
        await setupNotificationChannel();
        await requestNotificationPermission();
        await requestLocationPermission();
        await registerBackgroundAlertTask();
      } catch (error) {
        console.error('Initialization error:', error);
      }
    }
    init();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
        <Toast />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
