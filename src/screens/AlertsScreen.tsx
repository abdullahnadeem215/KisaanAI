import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  StatusBar, 
  ActivityIndicator,
  RefreshControl 
} from 'react-native';
import { Colors } from '../utils/colors';
import UrduText from '../components/UrduText';
import AlertCard from '../components/AlertCard';
import { fetchRegionalAlerts } from '../services/alertService';
import { getCurrentLocation } from '../services/locationService';
import { Alert } from '../types';

const AlertsScreen = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [district, setDistrict] = useState('فیصل آباد');

  const loadAlerts = async () => {
    setLoading(true);
    try {
      const loc = await getCurrentLocation();
      setDistrict(loc.district);
      const data = await fetchRegionalAlerts(loc.district);
      setAlerts(data);
    } catch (e) {
      console.log('Error loading alerts', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadAlerts();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <View style={styles.header}>
        <UrduText bold size={24} color={Colors.textPrimary}>زرعی الرٹس</UrduText>
        <UrduText size={14} color={Colors.textSecondary}>
          مقام: {district}
        </UrduText>
      </View>

      {loading && !refreshing ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={alerts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <AlertCard alert={item} />}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <UrduText color={Colors.textTertiary}>فی الحال کوئی نیا الرٹ موجود نہیں ہے۔</UrduText>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    alignItems: 'flex-end',
  },
  list: {
    padding: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    marginTop: 100,
    alignItems: 'center',
  }
});

export default AlertsScreen;
