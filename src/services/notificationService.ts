import notifee, { AndroidImportance, AuthorizationStatus } from '@notifee/react-native';

export async function requestNotificationPermission() {
  const settings = await notifee.requestPermission();
  return settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED;
}

export async function setupNotificationChannel() {
  await notifee.createChannel({
    id: 'kisanai_alerts',
    name: 'KisanAI Alerts',
    importance: AndroidImportance.HIGH,
    description: 'Notifications for crop diseases and weather alerts',
  });
}

export async function displayLocalNotification(title: string, body: string, data?: any) {
  await notifee.displayNotification({
    title,
    body,
    android: {
      channelId: 'kisanai_alerts',
      smallIcon: 'ic_launcher', // Ensure this exists or use a default
      pressAction: {
        id: 'default',
      },
    },
    data
  });
}
