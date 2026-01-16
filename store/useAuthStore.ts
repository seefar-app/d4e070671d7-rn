import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';

interface AuthState {
  isOnboarded: boolean;
  hasBiometric: boolean;
  pin: string | null;
  
  // Actions
  checkOnboarding: () => Promise<boolean>;
  setOnboarded: (value: boolean) => Promise<void>;
  checkBiometricSupport: () => Promise<boolean>;
  authenticateWithBiometric: () => Promise<boolean>;
  setPin: (pin: string) => Promise<void>;
  verifyPin: (pin: string) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isOnboarded: false,
  hasBiometric: false,
  pin: null,
  
  checkOnboarding: async () => {
    try {
      const value = await SecureStore.getItemAsync('onboarded');
      const isOnboarded = value === 'true';
      set({ isOnboarded });
      return isOnboarded;
    } catch {
      return false;
    }
  },
  
  setOnboarded: async (value) => {
    await SecureStore.setItemAsync('onboarded', value.toString());
    set({ isOnboarded: value });
  },
  
  checkBiometricSupport: async () => {
    try {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      const hasBiometric = compatible && enrolled;
      set({ hasBiometric });
      return hasBiometric;
    } catch {
      return false;
    }
  },
  
  authenticateWithBiometric: async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to access BitGold',
        fallbackLabel: 'Use PIN',
        disableDeviceFallback: false,
      });
      return result.success;
    } catch {
      return false;
    }
  },
  
  setPin: async (pin) => {
    await SecureStore.setItemAsync('user_pin', pin);
    set({ pin });
  },
  
  verifyPin: async (pin) => {
    try {
      const storedPin = await SecureStore.getItemAsync('user_pin');
      return storedPin === pin;
    } catch {
      return false;
    }
  },
}));