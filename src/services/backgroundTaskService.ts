import BackgroundFetch from 'react-native-background-fetch';
import { getCurrentLocation } from './locationService';
import { fetchRegionalAlerts } from './alertService';
import { displayLocalNotification } from './notificationService';
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function runBackgroundAlertCheck() {
  try {
    const location = await getCurrentLocation();
    const alerts = await fetchRegionalAlerts(location.district);
    
    if (alerts.length > 0) {
      const lastAlertId = await AsyncStorage.getItem('last_notified_alert_id');
      const latestAlert = alerts[0];

      if (latestAlert.id !== lastAlertId) {
        await displayLocalNotification(
          latestAlert.title_ur,
          latestAlert.description_ur,
          { alertId: latestAlert.id }
        );
        await AsyncStorage.setItem('last_notified_alert_id', latestAlert.id);
      }
    }
  } catch (error) {
    console.error('Background task error:', error);
  }
}

export async function registerBackgroundAlertTask() {
  const onEvent = async (taskId: string) => {
    console.log('[BackgroundFetch] event received:', taskId);
    await runBackgroundAlertCheck();
    BackgroundFetch.finish(taskId);
  };

  const onTimeout = async (taskId: string) => {
    console.warn('[BackgroundFetch] TIMEOUT:', taskId);
    BackgroundFetch.finish(taskId);
  };

  const status = await BackgroundFetch.configure({
    minimumFetchInterval: 15, // minutes (minimum allowed by OS)
    stopOnTerminate: false,
    enableHeadless: true,
    startOnBoot: true,
    requiredNetworkType: BackgroundFetch.NETWORK_TYPE_ANY,
  }, onEvent, onTimeout);

  console.log('[BackgroundFetch] configure status:', status);
}
