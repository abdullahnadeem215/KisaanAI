import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  StatusBar,
  Alert as RNAlert 
} from 'react-native';
import { Colors } from '../utils/colors';
import UrduText from '../components/UrduText';
import { getScanHistory, clearScanHistory } from '../utils/storage';
import { ScanRecord } from '../types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const HistoryScreen = ({ navigation }: any) => {
  const [history, setHistory] = useState<ScanRecord[]>([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadHistory();
    });
    return unsubscribe;
  }, [navigation]);

  const loadHistory = async () => {
    const data = await getScanHistory();
    setHistory(data);
  };

  const handleClear = () => {
    RNAlert.alert(
      'تاریخ ختم کریں',
      'کیا آپ واقعی تمام ریکارڈ ختم کرنا چاہتے ہیں؟',
      [
        { text: 'نہیں', style: 'cancel' },
        { 
          text: 'ہاں', 
          onPress: async () => {
            await clearScanHistory();
            setHistory([]);
          }
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: ScanRecord }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('Result', { 
        imageUri: item.imageUri, 
        imageBase64: null, // History doesn't need base64, ResultScreen handles it
        fromHistory: true,
        result: item.result // Pass result directly to skip analysis
      })}
    >
      <Image source={{ uri: item.imageUri }} style={styles.image} />
      <View style={styles.info}>
        <UrduText bold color={item.result.healthy ? Colors.success : Colors.danger}>
          {item.result.healthy ? 'صحت مند' : item.result.disease_name_ur}
        </UrduText>
        <UrduText size={12} color={Colors.textTertiary}>
          {new Date(item.timestamp).toLocaleDateString()}
        </UrduText>
      </View>
      <Icon name="chevron-left" size={24} color={Colors.border} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClear}>
          <Icon name="delete-outline" size={24} color={Colors.danger} />
        </TouchableOpacity>
        <UrduText bold size={24} color={Colors.textPrimary}>تاریخ</UrduText>
      </View>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Icon name="history" size={64} color={Colors.border} />
            <UrduText color={Colors.textTertiary} style={{ marginTop: 10 }}>
              کوئی ریکارڈ موجود نہیں ہے۔
            </UrduText>
          </View>
        }
      />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  list: {
    padding: 15,
  },
  card: {
    flexDirection: 'row-reverse',
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 1,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    marginRight: 15,
    alignItems: 'flex-end',
  },
  empty: {
    marginTop: 150,
    alignItems: 'center',
  }
});

export default HistoryScreen;
