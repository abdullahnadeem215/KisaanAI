import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Dimensions, 
  StatusBar,
  Alert 
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../utils/colors';
import UrduText from '../components/UrduText';
import CropCard from '../components/CropCard';
import { getCurrentLocation } from '../services/locationService';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }: any) => {
  const [district, setDistrict] = useState('فیصل آباد');

  useEffect(() => {
    async function fetchLocation() {
      try {
        const loc = await getCurrentLocation();
        setDistrict(loc.district);
      } catch (e) {
        console.log('Location fetch failed');
      }
    }
    fetchLocation();
  }, []);

  const handleImageAction = async (type: 'camera' | 'library') => {
    const options = {
      mediaType: 'photo' as const,
      includeBase64: true,
      maxWidth: 1024,
      maxHeight: 1024,
      quality: 0.8,
    };

    const result = type === 'camera' 
      ? await launchCamera(options) 
      : await launchImageLibrary(options);

    if (result.assets && result.assets[0]) {
      const asset = result.assets[0];
      navigation.navigate('Result', {
        imageUri: asset.uri,
        imageBase64: asset.base64,
        mimeType: asset.type
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <LinearGradient 
        colors={[Colors.primary, Colors.primaryLight]} 
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Icon name="wheat" size={48} color="#FFF" />
          <UrduText bold size={32} color="#FFF">KisanAI</UrduText>
          <UrduText size={16} color="#FFF" style={styles.subtitle}>
            کسان کا ذہین ساتھی
          </UrduText>
          
          <View style={styles.locationPill}>
            <Icon name="map-marker" size={14} color="#FFF" />
            <UrduText size={12} color="#FFF" style={{ marginLeft: 4 }}>
              {district}
            </UrduText>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.bottomSection}>
        <View style={styles.actionCard}>
          <TouchableOpacity 
            style={styles.mainButton}
            onPress={() => handleImageAction('camera')}
          >
            <Icon name="camera" size={24} color="#FFF" style={{ marginLeft: 10 }} />
            <UrduText bold size={18} color="#FFF">تصویر لیں</UrduText>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <UrduText color={Colors.textTertiary} size={14} style={{ marginHorizontal: 10 }}>یا</UrduText>
            <View style={styles.line} />
          </View>

          <TouchableOpacity 
            style={[styles.mainButton, { backgroundColor: Colors.primaryLighter }]}
            onPress={() => handleImageAction('library')}
          >
            <Icon name="image-multiple" size={24} color="#FFF" style={{ marginLeft: 10 }} />
            <UrduText bold size={18} color="#FFF">گیلری سے چنیں</UrduText>
          </TouchableOpacity>
        </View>

        <View style={styles.quickScanSection}>
          <UrduText bold size={20} color={Colors.textPrimary} style={styles.sectionTitle}>
            تیز اسکین
          </UrduText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cropList}>
            <CropCard name_ur="گندم" emoji="🌾" onPress={() => Alert.alert('معلومات', 'گندم کی اسکیننگ جلد آرہی ہے')} />
            <CropCard name_ur="کپاس" emoji="☁️" onPress={() => Alert.alert('معلومات', 'کپاس کی اسکیننگ جلد آرہی ہے')} />
            <CropCard name_ur="چاول" emoji="🍚" onPress={() => Alert.alert('معلومات', 'چاول کی اسکیننگ جلد آرہی ہے')} />
            <CropCard name_ur="گنا" emoji="🎋" onPress={() => Alert.alert('معلومات', 'گنے کی اسکیننگ جلد آرہی ہے')} />
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    height: height * 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: StatusBar.currentHeight || 0,
  },
  subtitle: {
    marginTop: 5,
    opacity: 0.9,
  },
  locationPill: {
    flexDirection: 'row-reverse',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  bottomSection: {
    flex: 1,
    marginTop: -40,
    paddingHorizontal: 20,
  },
  actionCard: {
    backgroundColor: '#FFF',
    borderRadius: 25,
    padding: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  mainButton: {
    flexDirection: 'row-reverse',
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  quickScanSection: {
    marginTop: 30,
  },
  sectionTitle: {
    marginBottom: 15,
    textAlign: 'right',
  },
  cropList: {
    paddingBottom: 20,
    flexDirection: 'row-reverse',
  }
});

export default HomeScreen;
