import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'accent' | 'success' | 'error';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export const ThemedText: React.FC<ThemedTextProps> = ({ 
  style, 
  variant = 'default',
  size = 'base',
  weight = 'normal',
  ...props 
}) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  
  const variantColors = {
    default: colors.text,
    secondary: colors.textSecondary,
    accent: colors.tint,
    success: colors.success,
    error: colors.error,
  };
  
  const sizeStyles = {
    xs: 10,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  };
  
  const weightStyles = {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  };
  
  return (
    <Text 
      style={[
        { 
          color: variantColors[variant],
          fontSize: sizeStyles[size],
          fontWeight: weightStyles[weight],
        },
        style,
      ]} 
      {...props} 
    />
  );
};