export interface User {
  id: string;
  email: string;
  phone?: string;
  fullName: string;
  avatar?: string;
  kycStatus: 'none' | 'pending' | 'verified' | 'rejected';
  createdAt: Date;
  twoFactorEnabled: boolean;
  preferredCurrency: 'USD' | 'EUR' | 'GBP';
  biometricEnabled: boolean;
  referralCode: string;
  totalReferrals: number;
}

export interface Wallet {
  id: string;
  userId: string;
  address: string;
  balance: number;
  cryptoType: CryptoType;
  lastSyncedAt: Date;
  isDefault: boolean;
}

export type CryptoType = 'BTC' | 'ETH' | 'USDT' | 'SOL' | 'XRP' | 'DOGE';

export type OrderStatus = 'pending' | 'processing' | 'filled' | 'partially_filled' | 'cancelled' | 'expired' | 'failed';

export interface Order {
  id: string;
  userId: string;
  type: 'buy' | 'sell';
  orderType: 'market' | 'limit';
  cryptoType: CryptoType;
  amount: number;
  pricePerUnit: number;
  totalPrice: number;
  fee: number;
  status: OrderStatus;
  filledAmount: number;
  createdAt: Date;
  completedAt?: Date;
  limitPrice?: number;
}

export interface PriceAlert {
  id: string;
  userId: string;
  cryptoType: CryptoType;
  targetPrice: number;
  condition: 'above' | 'below';
  isActive: boolean;
  createdAt: Date;
  triggeredAt?: Date;
}

export interface Transaction {
  id: string;
  fromUserId: string;
  toUserId?: string;
  toAddress?: string;
  cryptoType: CryptoType;
  amount: number;
  fee: number;
  status: 'pending' | 'confirmed' | 'failed';
  txHash?: string;
  timestamp: Date;
  type: 'send' | 'receive' | 'buy' | 'sell';
}

export interface SocialPost {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  isVerified: boolean;
  content: string;
  cryptoMention?: CryptoType;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  likes: number;
  comments: number;
  shares: number;
  timestamp: Date;
  hasLiked: boolean;
}

export interface Referral {
  id: string;
  referrerId: string;
  refereeId: string;
  refereeName: string;
  refereeAvatar: string;
  bonusAmount: number;
  status: 'pending' | 'completed';
  createdAt: Date;
}

export interface CryptoPrice {
  symbol: CryptoType;
  name: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  marketCap: number;
  lastUpdated: Date;
  sparkline: number[];
}

export interface ChartDataPoint {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PortfolioAsset {
  cryptoType: CryptoType;
  amount: number;
  value: number;
  allocation: number;
  averageBuyPrice: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface SecurityDevice {
  id: string;
  name: string;
  type: 'ios' | 'android' | 'web';
  lastActive: Date;
  location: string;
  isCurrent: boolean;
}