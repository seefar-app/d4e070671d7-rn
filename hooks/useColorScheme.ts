import { useColorScheme as useRNColorScheme } from 'react-native';

export function useColorScheme() {
  // For this app, we'll primarily use dark mode to match the fintech theme
  // but still support system preference
  const colorScheme = useRNColorScheme();
  return colorScheme ?? 'dark';
}