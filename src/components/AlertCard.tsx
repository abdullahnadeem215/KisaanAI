import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Alert } from '../types';
import { Colors } from '../utils/colors';
import UrduText from './UrduText';
import SeverityBadge from './SeverityBadge';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AlertCardProps {
  alert: Alert;
}

const AlertCard: React.FC<AlertCardProps> = ({ alert }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.7} 
      onPress={toggleExpand}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <UrduText bold size={18} color={Colors.textPrimary}>{alert.title_ur}</UrduText>
          <SeverityBadge severity={alert.severity} />
        </View>
        <UrduText color={Colors.textSecondary} size={14}>
          فصل: {alert.crop_ur} | {alert.source}
        </UrduText>
      </View>

      {expanded && (
        <View style={styles.content}>
          <View style={styles.divider} />
          <UrduText style={styles.description}>{alert.description_ur}</UrduText>
          
          <UrduText bold style={styles.sectionTitle}>احتیاطی تدابیر:</UrduText>
          {alert.precautions_ur.map((p, index) => (
            <View key={index} style={styles.bulletRow}>
              <UrduText style={styles.bulletText}>• {p}</UrduText>
            </View>
          ))}
          
          <View style={styles.footer}>
            <UrduText size={12} color={Colors.textTertiary}>
              تاریخ: {alert.valid_from} سے {alert.valid_until}
            </UrduText>
          </View>
        </View>
      )}
      
      <View style={styles.expandIcon}>
        <Icon name={expanded ? "chevron-up" : "chevron-down"} size={20} color={Colors.textTertiary} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    marginVertical: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    marginBottom: 4,
  },
  titleRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  content: {
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 12,
  },
  description: {
    marginBottom: 16,
    lineHeight: 22,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  bulletRow: {
    marginBottom: 4,
    paddingRight: 8,
  },
  bulletText: {
    lineHeight: 20,
  },
  footer: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceSecondary,
    paddingTop: 8,
  },
  expandIcon: {
    alignItems: 'center',
    marginTop: 4,
  }
});

export default AlertCard;
