import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';

interface UrduTextProps extends TextProps {
  bold?: boolean;
  size?: number;
  color?: string;
}

const UrduText: React.FC<UrduTextProps> = ({ 
  children, 
  style, 
  bold, 
  size = 16, 
  color = '#000', 
  ...props 
}) => {
  return (
    <Text 
      style={[
        styles.urdu, 
        { fontSize: size, color: color, fontWeight: bold ? 'bold' : 'normal' },
        style
      ]} 
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  urdu: {
    fontFamily: 'System', // On Android, System fonts handle Urdu well. For custom fonts, use Jameel Noori Nastaleeq
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});

export default UrduText;
