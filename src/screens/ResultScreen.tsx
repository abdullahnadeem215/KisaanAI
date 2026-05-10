import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../utils/colors';
import UrduText from '../components/UrduText';
import SeverityBadge from '../components/SeverityBadge';
import { analyzeCropDisease } from '../services/geminiService';
import { DiseaseResult } from '../types';
import { saveScanToHistory } from '../utils/storage';
import LoadingOverlay from '../components/LoadingOverlay';

const { width } = Dimensions.get('window');

const ResultScreen = ({ route, navigation }: any) => {
  const { imageUri, imageBase64, mimeType } = route.params;
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<'symptoms' | 'treatment' | 'prevention' | null>('symptoms');

  useEffect(() => {
    if (route.params?.result) {
      setResult(route.params.result);
      setLoading(false);
    } else {
      performAnalysis();
    }
  }, []);

  const performAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeCropDisease(imageBase64, mimeType);
      setResult(data);
      
      // Save to history
      await saveScanToHistory({
        id: Date.now().toString(),
        timestamp: Date.now(),
        imageUri,
        result: data
      });
    } catch (err: any) {
      setError(err.message || 'تجزیہ کرنے میں ناکامی ہوئی۔');
    } finally {
      setLoading(false);
    }
  };

  const AccordionItem = ({ title, content, type, bg }: any) => (
    <View style={[styles.accordionItem, { backgroundColor: bg || '#FFF' }]}>
      <TouchableOpacity 
        style={styles.accordionHeader} 
        onPress={() => setExpandedSection(expandedSection === type ? null : type)}
      >
        <Icon name={expandedSection === type ? "chevron-up" : "chevron-down"} size={20} color={Colors.textSecondary} />
        <UrduText bold size={18} color={Colors.textPrimary}>{title}</UrduText>
      </TouchableOpacity>
      {expandedSection === type && (
        <View style={styles.accordionContent}>
          <UrduText style={styles.contentText}>{content}</UrduText>
        </View>
      )}
    </View>
  );

  if (loading) return <LoadingOverlay visible={loading} />;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView>
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          <LinearGradient 
            colors={['transparent', 'rgba(0,0,0,0.7)']} 
            style={styles.imageOverlay}
          />
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-right" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {error ? (
          <View style={styles.errorCard}>
            <Icon name="alert-circle" size={48} color={Colors.danger} />
            <UrduText style={styles.errorText}>{error}</UrduText>
            <TouchableOpacity style={styles.retryButton} onPress={performAnalysis}>
              <UrduText color="#FFF" bold>دوبارہ کوشش کریں</UrduText>
            </TouchableOpacity>
          </View>
        ) : result && (
          <View style={styles.content}>
            <View style={styles.resultHeader}>
              {result.healthy ? (
                <View style={styles.healthyBadge}>
                  <Icon name="check-circle" size={40} color={Colors.success} />
                  <UrduText bold size={24} color={Colors.success} style={{ marginTop: 10 }}>
                    فصل صحت مند ہے ✅
                  </UrduText>
                </View>
              ) : (
                <>
                  <UrduText bold size={26} color={Colors.danger} style={styles.diseaseUr}>
                    {result.disease_name_ur}
                  </UrduText>
                  <UrduText size={16} color={Colors.textSecondary} style={styles.diseaseEn}>
                    {result.disease_name_en}
                  </UrduText>
                  
                  <View style={styles.badgeRow}>
                    <SeverityBadge severity={result.severity} />
                    <View style={styles.confidencePill}>
                      <UrduText size={12} color={Colors.primary}>
                        یقین: {result.confidence_percent}%
                      </UrduText>
                    </View>
                  </View>
                </>
              )}
            </View>

            {!result.healthy && (
              <View style={styles.detailsSection}>
                <AccordionItem 
                  title="🔍 علامات" 
                  content={result.symptoms_ur} 
                  type="symptoms" 
                />
                <AccordionItem 
                  title="💊 علاج" 
                  content={result.treatment_ur} 
                  type="treatment"
                  bg={Colors.successLight}
                />
                <AccordionItem 
                  title="🛡 بچاؤ" 
                  content={result.prevention_ur} 
                  type="prevention" 
                />
              </View>
            )}

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={[styles.actionBtn, { backgroundColor: Colors.primary }]}
                onPress={() => navigation.popToTop()}
              >
                <UrduText color="#FFF" bold>دوبارہ اسکین کریں 🔄</UrduText>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  imageContainer: {
    width: width,
    height: 250,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 8,
    borderRadius: 20,
  },
  content: {
    padding: 20,
    marginTop: -30,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    minHeight: 500,
  },
  resultHeader: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 20,
    elevation: 3,
    alignItems: 'center',
    marginBottom: 20,
  },
  diseaseUr: {
    textAlign: 'center',
    marginBottom: 5,
  },
  diseaseEn: {
    textAlign: 'center',
    marginBottom: 15,
  },
  badgeRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  confidencePill: {
    backgroundColor: Colors.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginLeft: 10,
  },
  healthyBadge: {
    alignItems: 'center',
    padding: 20,
  },
  detailsSection: {
    marginBottom: 20,
  },
  accordionItem: {
    borderRadius: 15,
    marginBottom: 10,
    overflow: 'hidden',
    elevation: 1,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    alignItems: 'center',
  },
  accordionContent: {
    padding: 15,
    paddingTop: 0,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  contentText: {
    lineHeight: 24,
  },
  errorCard: {
    marginTop: 100,
    alignItems: 'center',
    padding: 30,
  },
  errorText: {
    marginTop: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: Colors.danger,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 15,
  },
  buttonRow: {
    marginBottom: 40,
  },
  actionBtn: {
    height: 56,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default ResultScreen;
