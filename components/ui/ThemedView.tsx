import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'secondary' | 'card';
}

export const ThemedView: React.FC<ThemedViewProps> = ({ 
  style, 
  variant = 'default',
  ...props 
}) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  
  const variantStyles = {
    default: { backgroundColor: colors.background },
    secondary: { backgroundColor: colors.backgroundSecondary },
    card: { backgroundColor: colors.card },
  };
  
  return <View style={[variantStyles[variant], style]} {...props} />;
};