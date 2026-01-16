import React from 'react';
import { 
  Pressable, 
  Text, 
  ActivityIndicator, 
  View,
  StyleSheet,
  ViewStyle,
  TextStyle 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring 
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'success';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
  textStyle,
}) => {
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(scale.value) }],
  }));
  
  const handlePressIn = () => {
    scale.value = 0.96;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };
  
  const handlePressOut = () => {
    scale.value = 1;
  };
  
  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress();
    }
  };
  
  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 16, fontSize: 14, iconSize: 16 },
    md: { paddingVertical: 14, paddingHorizontal: 24, fontSize: 16, iconSize: 20 },
    lg: { paddingVertical: 18, paddingHorizontal: 32, fontSize: 18, iconSize: 24 },
  };
  
  const variantStyles = {
    primary: {
      gradient: ['#d97706', '#f59e0b', '#fbbf24'] as const,
      textColor: '#ffffff',
      borderColor: 'transparent',
    },
    secondary: {
      gradient: ['#1e293b', '#334155'] as const,
      textColor: '#f1f5f9',
      borderColor: 'transparent',
    },
    success: {
      gradient: ['#16a34a', '#22c55e'] as const,
      textColor: '#ffffff',
      borderColor: 'transparent',
    },
    destructive: {
      gradient: ['#dc2626', '#ef4444'] as const,
      textColor: '#ffffff',
      borderColor: 'transparent',
    },
    outline: {
      gradient: null,
      textColor: '#d97706',
      borderColor: '#d97706',
    },
    ghost: {
      gradient: null,
      textColor: '#d97706',
      borderColor: 'transparent',
    },
  };
  
  const currentSize = sizeStyles[size];
  const currentVariant = variantStyles[variant];
  
  const renderContent = () => (
    <View style={styles.contentContainer}>
      {loading ? (
        <ActivityIndicator 
          color={currentVariant.textColor} 
          size={size === 'sm' ? 'small' : 'small'}
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons 
              name={icon} 
              size={currentSize.iconSize} 
              color={currentVariant.textColor}
              style={{ marginRight: 8 }}
            />
          )}
          <Text 
            style={[
              styles.text, 
              { 
                fontSize: currentSize.fontSize, 
                color: currentVariant.textColor,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <Ionicons 
              name={icon} 
              size={currentSize.iconSize} 
              color={currentVariant.textColor}
              style={{ marginLeft: 8 }}
            />
          )}
        </>
      )}
    </View>
  );
  
  const buttonStyle = [
    styles.button,
    {
      paddingVertical: currentSize.paddingVertical,
      paddingHorizontal: currentSize.paddingHorizontal,
      borderColor: currentVariant.borderColor,
      borderWidth: variant === 'outline' ? 2 : 0,
      opacity: disabled ? 0.5 : 1,
    },
    fullWidth && styles.fullWidth,
    !currentVariant.gradient && { backgroundColor: 'transparent' },
    style,
  ];
  
  if (currentVariant.gradient) {
    return (
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        disabled={disabled || loading}
        style={[animatedStyle, fullWidth && styles.fullWidth]}
      >
        <LinearGradient
          colors={currentVariant.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={buttonStyle}
        >
          {renderContent()}
        </LinearGradient>
      </AnimatedPressable>
    );
  }
  
  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled || loading}
      style={[animatedStyle, buttonStyle]}
    >
      {renderContent()}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});