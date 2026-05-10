import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../utils/colors';

interface SeverityBadgeProps {
  severity: 'Low' | 'Medium' | 'High' | 'Severe' | null;
}

const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity }) => {
  if (!severity) return null;

  const getStyles = () => {
    switch (severity) {
      case 'Low': return { bg: Colors.successLight, text: Colors.success, label: 'کم' };
      case 'Medium': return { bg: Colors.warningLight, text: Colors.warning, label: 'درمیانہ' };
      case 'High': return { bg: Colors.dangerLight, text: Colors.danger, label: 'زیادہ' };
      case 'Severe': return { bg: Colors.danger, text: '#FFF', label: 'شدید' };
      default: return { bg: Colors.border, text: Colors.textSecondary, label: '-' };
    }
  };

  const { bg, text, label } = getStyles();

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default SeverityBadge;
