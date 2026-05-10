import axios from 'axios';
import { Alert } from '../types';
import { MOCK_ALERTS } from '../data/mockAlerts';

const ALERTS_JSON_URL = 'https://raw.githubusercontent.com/abdullahnadeem215/FasalDoc/main/alerts.json';

export async function fetchRegionalAlerts(district: string): Promise<Alert[]> {
  try {
    const response = await axios.get(ALERTS_JSON_URL, { timeout: 5000 });
    const alerts: Alert[] = response.data;
    
    // Filter alerts for the user's district
    return alerts.filter(alert => 
      alert.affected_districts.some(d => d.toLowerCase() === district.toLowerCase())
    );
  } catch (error) {
    console.warn('Failed to fetch remote alerts, using mock data:', error);
    // Fallback to mock data filtered by district
    return MOCK_ALERTS.filter(alert => 
      alert.affected_districts.some(d => d.toLowerCase() === district.toLowerCase())
    );
  }
}

export async function getAllAlerts(): Promise<Alert[]> {
  try {
    const response = await axios.get(ALERTS_JSON_URL, { timeout: 5000 });
    return response.data;
  } catch (error) {
    return MOCK_ALERTS;
  }
}
