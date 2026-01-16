import React from 'react';
import { View, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  FadeInDown 
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'gradient' | 'glass';
  onPress?: () => void;
  style?: ViewStyle;
  index?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  onPress,
  style,
  index = 0,
}) => {
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(scale.value) }],
  }));
  
  const handlePressIn = () => {
    if (onPress) {
      scale.value = 0.98;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };
  
  const handlePressOut = () => {
    scale.value = 1;
  };
  
  const variantStyles = {
    default: {
      backgroundColor: '#0f172a',
      borderColor: '#1e293b',
    },
    elevated: {
      backgroundColor: '#0f172a',
      borderColor: '#1e293b',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    gradient: {},
    glass: {
      backgroundColor: 'rgba(15, 23, 42, 0.8)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
  };
  
  const content = (
    <View style={[styles.card, variantStyles[variant], style]}>
      {children}
    </View>
  );
  
  if (variant === 'gradient') {
    const gradientContent = (
      <LinearGradient
        colors={['rgba(217, 119, 6, 0.15)', 'rgba(245, 158, 11, 0.05)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, styles.gradientCard, style]}
      >
        {children}
      </LinearGradient>
    );
    
    if (onPress) {
      return (
        <AnimatedPressable
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
          style={animatedStyle}
          entering={FadeInDown.delay(index * 100).duration(400)}
        >
          {gradientContent}
        </AnimatedPressable>
      );
    }
    
    return (
      <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
        {gradientContent}
      </Animated.View>
    );
  }
  
  if (onPress) {
    return (
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={animatedStyle}
        entering={FadeInDown.delay(index * 100).duration(400)}
      >
        {content}
      </AnimatedPressable>
    );
  }
  
  return (
    <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
      {content}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
  },
  gradientCard: {
    borderColor: 'rgba(217, 119, 6, 0.3)',
    borderWidth: 1,
  },
});