const tintColorLight = '#d97706';
const tintColorDark = '#f59e0b';

export const Colors = {
  light: {
    text: '#1c1917',
    textSecondary: '#78716c',
    background: '#fafaf9',
    backgroundSecondary: '#f5f5f4',
    tint: tintColorLight,
    tabIconDefault: '#a8a29e',
    tabIconSelected: tintColorLight,
    border: '#e7e5e4',
    card: '#ffffff',
    success: '#22c55e',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
    gradientStart: '#d97706',
    gradientMiddle: '#f59e0b',
    gradientEnd: '#fbbf24',
  },
  dark: {
    text: '#fafaf9',
    textSecondary: '#a8a29e',
    background: '#020617',
    backgroundSecondary: '#0f172a',
    tint: tintColorDark,
    tabIconDefault: '#64748b',
    tabIconSelected: tintColorDark,
    border: '#1e293b',
    card: '#0f172a',
    success: '#4ade80',
    error: '#f87171',
    warning: '#fbbf24',
    info: '#60a5fa',
    gradientStart: '#d97706',
    gradientMiddle: '#f59e0b',
    gradientEnd: '#fbbf24',
  },
};

export const CryptoColors: Record<string, string> = {
  BTC: '#f7931a',
  ETH: '#627eea',
  USDT: '#26a17b',
  SOL: '#9945ff',
  XRP: '#23292f',
  DOGE: '#c2a633',
};

export const StatusColors = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  filled: '#22c55e',
  partially_filled: '#8b5cf6',
  cancelled: '#6b7280',
  expired: '#9ca3af',
  failed: '#ef4444',
};