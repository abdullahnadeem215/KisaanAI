import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScanRecord } from '../types';

const HISTORY_KEY = 'kisanai_scan_history';

export async function saveScanToHistory(record: ScanRecord) {
  try {
    const existing = await getScanHistory();
    const updated = [record, ...existing].slice(0, 50); // Keep last 50 scans
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving to history:', error);
  }
}

export async function getScanHistory(): Promise<ScanRecord[]> {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
}

export async function clearScanHistory() {
  await AsyncStorage.removeItem(HISTORY_KEY);
}
