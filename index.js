import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import BackgroundFetch from 'react-native-background-fetch';

AppRegistry.registerComponent(appName, () => App);

// Headless background task for alerts
BackgroundFetch.registerHeadlessTask(async (event) => {
  if (event.timeout) { 
    console.log('[BackgroundFetch] Headless task timeout');
    BackgroundFetch.finish(event.taskId); 
    return; 
  }
  
  console.log('[BackgroundFetch] Headless task started');
  try {
    const { runBackgroundAlertCheck } = require('./src/services/backgroundTaskService');
    await runBackgroundAlertCheck();
  } catch (error) {
    console.error('[BackgroundFetch] Headless task error:', error);
  }
  
  BackgroundFetch.finish(event.taskId);
});
