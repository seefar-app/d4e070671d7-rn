import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBorder?: boolean;
  showOnline?: boolean;
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'md',
  showBorder = false,
  showOnline = false,
  style,
}) => {
  const sizeStyles = {
    sm: { container: 32, text: 12, online: 8 },
    md: { container: 48, text: 16, online: 12 },
    lg: { container: 64, text: 20, online: 14 },
    xl: { container: 96, text: 32, online: 18 },
  };
  
  const currentSize = sizeStyles[size];
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  return (
    <View style={[styles.container, style]}>
      {showBorder ? (
        <LinearGradient
          colors={['#d97706', '#f59e0b', '#fbbf24']}
          style={[
            styles.borderGradient,
            { 
              width: currentSize.container + 6, 
              height: currentSize.container + 6,
              borderRadius: (currentSize.container + 6) / 2,
            },
          ]}
        >
          <View 
            style={[
              styles.innerBorder,
              { 
                width: currentSize.container + 2, 
                height: currentSize.container + 2,
                borderRadius: (currentSize.container + 2) / 2,
              },
            ]}
          >
            {source ? (
              <Image
                source={{ uri: source }}
                style={[
                  styles.image,
                  { 
                    width: currentSize.container, 
                    height: currentSize.container,
                    borderRadius: currentSize.container / 2,
                  },
                ]}
                contentFit="cover"
              />
            ) : (
              <View 
                style={[
                  styles.fallback,
                  { 
                    width: currentSize.container, 
                    height: currentSize.container,
                    borderRadius: currentSize.container / 2,
                  },
                ]}
              >
                <Text style={[styles.initials, { fontSize: currentSize.text }]}>
                  {name ? getInitials(name) : '?'}
                </Text>
              </View>
            )}
          </View>
        </LinearGradient>
      ) : source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            { 
              width: currentSize.container, 
              height: currentSize.container,
              borderRadius: currentSize.container / 2,
            },
          ]}
          contentFit="cover"
        />
      ) : (
        <View 
          style={[
            styles.fallback,
            { 
              width: currentSize.container, 
              height: currentSize.container,
              borderRadius: currentSize.container / 2,
            },
          ]}
        >
          <Text style={[styles.initials, { fontSize: currentSize.text }]}>
            {name ? getInitials(name) : '?'}
          </Text>
        </View>
      )}
      {showOnline && (
        <View 
          style={[
            styles.onlineIndicator,
            { 
              width: currentSize.online, 
              height: currentSize.online,
              borderRadius: currentSize.online / 2,
              right: showBorder ? 2 : 0,
              bottom: showBorder ? 2 : 0,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  borderGradient: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerBorder: {
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    backgroundColor: '#1e293b',
  },
  fallback: {
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#d97706',
    fontWeight: '700',
  },
  onlineIndicator: {
    position: 'absolute',
    backgroundColor: '#22c55e',
    borderWidth: 2,
    borderColor: '#020617',
  },
});