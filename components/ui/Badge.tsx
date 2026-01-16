import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  withSequence 
} from 'react-native-reanimated';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'premium';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  pulse?: boolean;
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'default',
  size = 'md',
  pulse = false,
  style,
}) => {
  const pulseStyle = useAnimatedStyle(() => {
    if (!pulse) return {};
    return {
      opacity: withRepeat(
        withSequence(
          withTiming(0.6, { duration: 800 }),
          withTiming(1, { duration: 800 })
        ),
        -1,
        true
      ),
    };
  });
  
  const variantStyles = {
    default: { bg: '#1e293b', text: '#94a3b8', border: '#334155' },
    success: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    warning: { bg: 'rgba(245, 158, 11, 0.15)', text: '#fbbf24', border: 'rgba(245, 158, 11, 0.3)' },
    error: { bg: 'rgba(239, 68, 68, 0.15)', text: '#f87171', border: 'rgba(239, 68, 68, 0.3)' },
    info: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    premium: { bg: 'rgba(217, 119, 6, 0.15)', text: '#fbbf24', border: 'rgba(217, 119, 6, 0.3)' },
  };
  
  const sizeStyles = {
    sm: { paddingVertical: 4, paddingHorizontal: 8, fontSize: 10 },
    md: { paddingVertical: 6, paddingHorizontal: 12, fontSize: 12 },
  };
  
  const currentVariant = variantStyles[variant];
  const currentSize = sizeStyles[size];
  
  if (variant === 'premium') {
    return (
      <Animated.View style={pulseStyle}>
        <LinearGradient
          colors={['rgba(217, 119, 6, 0.2)', 'rgba(245, 158, 11, 0.1)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.badge,
            {
              paddingVertical: currentSize.paddingVertical,
              paddingHorizontal: currentSize.paddingHorizontal,
              borderColor: currentVariant.border,
            },
            style,
          ]}
        >
          <Text style={[styles.text, { fontSize: currentSize.fontSize, color: currentVariant.text }]}>
            {label}
          </Text>
        </LinearGradient>
      </Animated.View>
    );
  }
  
  return (
    <Animated.View 
      style={[
        pulseStyle,
        styles.badge,
        {
          backgroundColor: currentVariant.bg,
          borderColor: currentVariant.border,
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
        },
        style,
      ]}
    >
      <Text style={[styles.text, { fontSize: currentSize.fontSize, color: currentVariant.text }]}>
        {label}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});