import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Linking,
  Switch,
  StatusBar
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../utils/colors';
import UrduText from '../components/UrduText';

const SettingsScreen = () => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    loadKey();
  }, []);

  const loadKey = async () => {
    const key = await AsyncStorage.getItem('kisanai_api_key');
    if (key) setApiKey(key);
  };

  const handleSave = async () => {
    if (!apiKey.trim()) {
      Toast.show({
        type: 'error',
        text1: 'خطا',
        text2: 'براہ کرم API Key درج کریں۔',
      });
      return;
    }

    await AsyncStorage.setItem('kisanai_api_key', apiKey.trim());
    Toast.show({
      type: 'success',
      text1: 'کامیابی',
      text2: 'API Key محفوظ کر لی گئی ہے۔',
    });
  };

  const Section = ({ title, children }: any) => (
    <View style={styles.section}>
      <UrduText bold size={18} color={Colors.primary} style={styles.sectionTitle}>
        {title}
      </UrduText>
      <View style={styles.sectionCard}>
        {children}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <View style={styles.header}>
        <UrduText bold size={24} color={Colors.textPrimary}>ترتیبات</UrduText>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Section title="Gemini API Key">
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={apiKey}
              onChangeText={setApiKey}
              placeholder="API Key یہاں درج کریں"
              secureTextEntry={!showKey}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowKey(!showKey)} style={styles.eyeBtn}>
              <Icon name={showKey ? "eye-off" : "eye"} size={20} color={Colors.textTertiary} />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <UrduText color="#FFF" bold>محفوظ کریں</UrduText>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => Linking.openURL('https://aistudio.google.com/app/apikey')}
            style={styles.linkBtn}
          >
            <UrduText color={Colors.accent} size={14}>مفت API کی حاصل کریں ←</UrduText>
          </TouchableOpacity>
        </Section>

        <Section title="ایپ کی معلومات">
          <View style={styles.infoRow}>
            <UrduText color={Colors.textSecondary}>ورژن</UrduText>
            <UrduText color={Colors.textPrimary}>1.0.0</UrduText>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <UrduText color={Colors.textSecondary}>ڈویلپر</UrduText>
            <UrduText color={Colors.textPrimary}>Abdullah Nadeem</UrduText>
          </View>
          <View style={styles.divider} />
          <View style={[styles.infoRow, { alignItems: 'flex-end' }]}>
            <UrduText color={Colors.textSecondary}>مقصد</UrduText>
            <UrduText color={Colors.textPrimary} style={{ textAlign: 'right' }}>
              پاکستانی کسانوں کے لیے فصلوں کی بیماریوں کا پتہ لگانے کا نظام
            </UrduText>
          </View>
        </Section>
      </ScrollView>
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
  scroll: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    marginBottom: 10,
    textAlign: 'right',
  },
  sectionCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    elevation: 1,
  },
  inputRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    height: 50,
    textAlign: 'right',
    color: Colors.textPrimary,
  },
  eyeBtn: {
    padding: 10,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  linkBtn: {
    alignItems: 'center',
  },
  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  }
});

export default SettingsScreen;
