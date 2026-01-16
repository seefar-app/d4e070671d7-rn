import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  withRepeat,
  Easing,
  runOnJS,
  FadeIn,
  FadeInUp,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useStore();
  const { checkOnboarding } = useAuthStore();
  
  // Bitcoin animation values
  const bitcoinScale = useSharedValue(0);
  const bitcoinRotation = useSharedValue(0);
  const bitcoinGlow = useSharedValue(0);
  const progressWidth = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  
  // Ring animations
  const ring1Scale = useSharedValue(0.8);
  const ring2Scale = useSharedValue(0.6);
  const ring3Scale = useSharedValue(0.4);
  
  useEffect(() => {
    // Bitcoin entrance
    bitcoinScale.value = withSequence(
      withTiming(1.2, { duration: 600, easing: Easing.out(Easing.back) }),
      withTiming(1, { duration: 300 })
    );
    
    // Bitcoin rotation
    bitcoinRotation.value = withDelay(
      300,
      withRepeat(
        withTiming(360, { duration: 8000, easing: Easing.linear }),
        -1,
        false
      )
    );
    
    // Glow pulse
    bitcoinGlow.value = withDelay(
      500,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 1000 }),
          withTiming(0.5, { duration: 1000 })
        ),
        -1,
        true
      )
    );
    
    // Ring animations
    ring1Scale.value = withDelay(
      200,
      withRepeat(
        withSequence(
          withTiming(1.2, { duration: 2000 }),
          withTiming(0.8, { duration: 2000 })
        ),
        -1,
        true
      )
    );
    
    ring2Scale.value = withDelay(
      400,
      withRepeat(
        withSequence(
          withTiming(1.1, { duration: 2500 }),
          withTiming(0.7, { duration: 2500 })
        ),
        -1,
        true
      )
    );
    
    ring3Scale.value = withDelay(
      600,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 3000 }),
          withTiming(0.6, { duration: 3000 })
        ),
        -1,
        true
      )
    );
    
    // Text fade in
    textOpacity.value = withDelay(800, withTiming(1, { duration: 600 }));
    
    // Progress bar
    progressWidth.value = withDelay(
      1000,
      withTiming(100, { duration: 2000, easing: Easing.inOut(Easing.ease) })
    );
    
    // Navigate after animation
    const timer = setTimeout(async () => {
      const isOnboarded = await checkOnboarding();
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 3500);
    
    return () => clearTimeout(timer);
  }, []);
  
  const bitcoinAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: bitcoinScale.value },
      { rotateY: `${bitcoinRotation.value}deg` },
    ],
  }));
  
  const glowAnimatedStyle = useAnimatedStyle(() => ({
    opacity: bitcoinGlow.value * 0.5,
    transform: [{ scale: 1 + bitcoinGlow.value * 0.3 }],
  }));
  
  const ring1Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring1Scale.value }],
    opacity: 0.3,
  }));
  
  const ring2Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring2Scale.value }],
    opacity: 0.2,
  }));
  
  const ring3Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring3Scale.value }],
    opacity: 0.1,
  }));
  
  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));
  
  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%`,
  }));
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#020617', '#0f172a', '#1e293b']}
        style={styles.gradient}
      >
        {/* Background particles */}
        <View style={styles.particlesContainer}>
          {[...Array(20)].map((_, i) => (
            <Animated.View
              key={i}
              entering={FadeIn.delay(i * 100).duration(1000)}
              style={[
                styles.particle,
                {
                  left: Math.random() * width,
                  top: Math.random() * height,
                  width: Math.random() * 4 + 2,
                  height: Math.random() * 4 + 2,
                  backgroundColor: `rgba(251, 191, 36, ${Math.random() * 0.3 + 0.1})`,
                },
              ]}
            />
          ))}
        </View>
        
        {/* Animated rings */}
        <View style={styles.ringsContainer}>
          <Animated.View style={[styles.ring, styles.ring1, ring1Style]} />
          <Animated.View style={[styles.ring, styles.ring2, ring2Style]} />
          <Animated.View style={[styles.ring, styles.ring3, ring3Style]} />
        </View>
        
        {/* Bitcoin icon with glow */}
        <View style={styles.logoContainer}>
          <Animated.View style={[styles.glow, glowAnimatedStyle]} />
          <Animated.View style={[styles.bitcoinContainer, bitcoinAnimatedStyle]}>
            <LinearGradient
              colors={['#d97706', '#f59e0b', '#fbbf24']}
              style={styles.bitcoinGradient}
            >
              <Text style={styles.bitcoinSymbol}>₿</Text>
            </LinearGradient>
          </Animated.View>
        </View>
        
        {/* Brand text */}
        <Animated.View style={[styles.textContainer, textStyle]}>
          <Text style={styles.brandName}>BitGold</Text>
          <Text style={styles.tagline}>Trade the Future</Text>
        </Animated.View>
        
        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressBar, progressStyle]}>
              <LinearGradient
                colors={['#d97706', '#f59e0b', '#fbbf24']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.progressGradient}
              />
            </Animated.View>
          </View>
          <Animated.Text style={[styles.loadingText, textStyle]}>
            Initializing secure connection...
          </Animated.Text>
        </View>
        
        {/* Security badges */}
        <Animated.View 
          entering={FadeInUp.delay(1500).duration(600)}
          style={styles.securityBadges}
        >
          <View style={styles.badge}>
            <Ionicons name="shield-checkmark" size={16} color="#4ade80" />
            <Text style={styles.badgeText}>256-bit Encryption</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="lock-closed" size={16} color="#4ade80" />
            <Text style={styles.badgeText}>Cold Storage</Text>
          </View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  particlesContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  particle: {
    position: 'absolute',
    borderRadius: 10,
  },
  ringsContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
  },
  ring1: {
    width: 200,
    height: 200,
  },
  ring2: {
    width: 280,
    height: 280,
  },
  ring3: {
    width: 360,
    height: 360,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  glow: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#f59e0b',
  },
  bitcoinContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    shadowColor: '#f59e0b',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  bitcoinGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bitcoinSymbol: {
    fontSize: 64,
    fontWeight: '900',
    color: '#ffffff',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  brandName: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 8,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  progressContainer: {
    width: width * 0.6,
    alignItems: 'center',
  },
  progressTrack: {
    width: '100%',
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressGradient: {
    flex: 1,
  },
  loadingText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 12,
  },
  securityBadges: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 60,
    gap: 20,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  badgeText: {
    fontSize: 11,
    color: '#4ade80',
    fontWeight: '600',
  },
});