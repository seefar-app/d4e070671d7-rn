import { create } from 'zustand';
import { 
  User, Wallet, Order, PriceAlert, Transaction, 
  SocialPost, CryptoPrice, PortfolioAsset, CryptoType, Referral 
} from '@/types';

interface AppState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  
  // Wallets
  wallets: Wallet[];
  activeWallet: Wallet | null;
  
  // Orders
  orders: Order[];
  activeOrder: Order | null;
  
  // Prices
  prices: CryptoPrice[];
  selectedCrypto: CryptoType;
  
  // Portfolio
  portfolio: PortfolioAsset[];
  totalPortfolioValue: number;
  
  // Alerts
  priceAlerts: PriceAlert[];
  
  // Transactions
  transactions: Transaction[];
  
  // Social
  socialPosts: SocialPost[];
  
  // Referrals
  referrals: Referral[];
  
  // UI State
  isLoading: boolean;
  bottomSheetOpen: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  setWallets: (wallets: Wallet[]) => void;
  setActiveWallet: (wallet: Wallet) => void;
  setOrders: (orders: Order[]) => void;
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status' | 'filledAmount'>) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  setPrices: (prices: CryptoPrice[]) => void;
  setSelectedCrypto: (crypto: CryptoType) => void;
  addPriceAlert: (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => void;
  togglePriceAlert: (alertId: string) => void;
  deletePriceAlert: (alertId: string) => void;
  addTransaction: (tx: Transaction) => void;
  setSocialPosts: (posts: SocialPost[]) => void;
  toggleLikePost: (postId: string) => void;
  setLoading: (loading: boolean) => void;
  setBottomSheetOpen: (open: boolean) => void;
}

// Mock data
const mockUser: User = {
  id: 'usr_001',
  email: 'alex.trading@email.com',
  phone: '+1 (555) 123-4567',
  fullName: 'Alex Thompson',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  kycStatus: 'verified',
  createdAt: new Date('2024-01-15'),
  twoFactorEnabled: true,
  preferredCurrency: 'USD',
  biometricEnabled: true,
  referralCode: 'ALEX2024',
  totalReferrals: 12,
};

const mockWallets: Wallet[] = [
  {
    id: 'wal_001',
    userId: 'usr_001',
    address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    balance: 0.5847,
    cryptoType: 'BTC',
    lastSyncedAt: new Date(),
    isDefault: true,
  },
  {
    id: 'wal_002',
    userId: 'usr_001',
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f8e2b0',
    balance: 3.245,
    cryptoType: 'ETH',
    lastSyncedAt: new Date(),
    isDefault: false,
  },
  {
    id: 'wal_003',
    userId: 'usr_001',
    address: 'TKzxdSv2FZKQrEqkKVgp5DcwEXBEKMg2Ax',
    balance: 5420.50,
    cryptoType: 'USDT',
    lastSyncedAt: new Date(),
    isDefault: false,
  },
];

const mockPrices: CryptoPrice[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 67842.50,
    change24h: 1245.30,
    changePercent24h: 1.87,
    high24h: 68250.00,
    low24h: 66100.00,
    volume24h: 28500000000,
    marketCap: 1330000000000,
    lastUpdated: new Date(),
    sparkline: [66500, 66800, 67100, 66900, 67200, 67500, 67300, 67600, 67842],
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3524.80,
    change24h: -45.20,
    changePercent24h: -1.27,
    high24h: 3590.00,
    low24h: 3480.00,
    volume24h: 15200000000,
    marketCap: 423000000000,
    lastUpdated: new Date(),
    sparkline: [3570, 3560, 3540, 3520, 3510, 3530, 3515, 3525, 3524],
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: 172.45,
    change24h: 8.75,
    changePercent24h: 5.34,
    high24h: 175.20,
    low24h: 162.80,
    volume24h: 3800000000,
    marketCap: 78000000000,
    lastUpdated: new Date(),
    sparkline: [163, 165, 168, 170, 169, 171, 173, 172, 172],
  },
  {
    symbol: 'XRP',
    name: 'Ripple',
    price: 0.5234,
    change24h: 0.0125,
    changePercent24h: 2.45,
    high24h: 0.5350,
    low24h: 0.5080,
    volume24h: 1200000000,
    marketCap: 28000000000,
    lastUpdated: new Date(),
    sparkline: [0.51, 0.512, 0.515, 0.518, 0.52, 0.519, 0.522, 0.523, 0.523],
  },
  {
    symbol: 'DOGE',
    name: 'Dogecoin',
    price: 0.1245,
    change24h: -0.0032,
    changePercent24h: -2.51,
    high24h: 0.1290,
    low24h: 0.1220,
    volume24h: 890000000,
    marketCap: 18000000000,
    lastUpdated: new Date(),
    sparkline: [0.127, 0.126, 0.125, 0.124, 0.125, 0.124, 0.123, 0.124, 0.124],
  },
];

const mockOrders: Order[] = [
  {
    id: 'ord_001',
    userId: 'usr_001',
    type: 'buy',
    orderType: 'market',
    cryptoType: 'BTC',
    amount: 0.025,
    pricePerUnit: 67500.00,
    totalPrice: 1687.50,
    fee: 8.44,
    status: 'filled',
    filledAmount: 0.025,
    createdAt: new Date('2024-12-10T14:30:00'),
    completedAt: new Date('2024-12-10T14:30:05'),
  },
  {
    id: 'ord_002',
    userId: 'usr_001',
    type: 'sell',
    orderType: 'limit',
    cryptoType: 'ETH',
    amount: 0.5,
    pricePerUnit: 3600.00,
    totalPrice: 1800.00,
    fee: 9.00,
    status: 'pending',
    filledAmount: 0,
    createdAt: new Date('2024-12-11T09:15:00'),
    limitPrice: 3600.00,
  },
  {
    id: 'ord_003',
    userId: 'usr_001',
    type: 'buy',
    orderType: 'market',
    cryptoType: 'SOL',
    amount: 5,
    pricePerUnit: 168.50,
    totalPrice: 842.50,
    fee: 4.21,
    status: 'filled',
    filledAmount: 5,
    createdAt: new Date('2024-12-09T11:45:00'),
    completedAt: new Date('2024-12-09T11:45:03'),
  },
];

const mockTransactions: Transaction[] = [
  {
    id: 'tx_001',
    fromUserId: 'usr_001',
    toAddress: 'bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq',
    cryptoType: 'BTC',
    amount: 0.015,
    fee: 0.00005,
    status: 'confirmed',
    txHash: '0x1234567890abcdef...',
    timestamp: new Date('2024-12-10T16:20:00'),
    type: 'send',
  },
  {
    id: 'tx_002',
    fromUserId: 'external',
    toUserId: 'usr_001',
    cryptoType: 'ETH',
    amount: 0.5,
    fee: 0,
    status: 'confirmed',
    txHash: '0xabcdef1234567890...',
    timestamp: new Date('2024-12-09T08:30:00'),
    type: 'receive',
  },
  {
    id: 'tx_003',
    fromUserId: 'usr_001',
    cryptoType: 'BTC',
    amount: 0.025,
    fee: 8.44,
    status: 'confirmed',
    timestamp: new Date('2024-12-10T14:30:05'),
    type: 'buy',
  },
];

const mockPriceAlerts: PriceAlert[] = [
  {
    id: 'alert_001',
    userId: 'usr_001',
    cryptoType: 'BTC',
    targetPrice: 70000,
    condition: 'above',
    isActive: true,
    createdAt: new Date('2024-12-08'),
  },
  {
    id: 'alert_002',
    userId: 'usr_001',
    cryptoType: 'ETH',
    targetPrice: 3400,
    condition: 'below',
    isActive: true,
    createdAt: new Date('2024-12-09'),
  },
];

const mockSocialPosts: SocialPost[] = [
  {
    id: 'post_001',
    userId: 'usr_expert_001',
    username: 'CryptoWhale',
    userAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    isVerified: true,
    content: '🚀 Bitcoin breaking through resistance! The golden cross on the daily chart suggests we might see $75K soon. Accumulation zone looking strong. #BTC #Bullish',
    cryptoMention: 'BTC',
    sentiment: 'bullish',
    likes: 1247,
    comments: 89,
    shares: 234,
    timestamp: new Date('2024-12-11T10:30:00'),
    hasLiked: false,
  },
  {
    id: 'post_002',
    userId: 'usr_expert_002',
    username: 'ETH_Analyst',
    userAvatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    isVerified: true,
    content: 'Ethereum showing weakness below key support. Watch the $3,450 level closely. If we break down, $3,200 is the next target. Stay cautious. 📊 #ETH',
    cryptoMention: 'ETH',
    sentiment: 'bearish',
    likes: 892,
    comments: 156,
    shares: 78,
    timestamp: new Date('2024-12-11T09:15:00'),
    hasLiked: true,
  },
  {
    id: 'post_003',
    userId: 'usr_expert_003',
    username: 'SolanaMax',
    userAvatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    isVerified: false,
    content: 'Solana ecosystem is on fire! 🔥 New NFT projects launching daily, TVL hitting new highs. This chain is seriously undervalued at current levels. #SOL',
    cryptoMention: 'SOL',
    sentiment: 'bullish',
    likes: 567,
    comments: 43,
    shares: 89,
    timestamp: new Date('2024-12-11T08:00:00'),
    hasLiked: false,
  },
  {
    id: 'post_004',
    userId: 'usr_expert_004',
    username: 'MarketInsider',
    userAvatar: 'https://randomuser.me/api/portraits/women/52.jpg',
    isVerified: true,
    content: 'Interesting divergence between BTC dominance and altcoins. We might be entering the early stages of alt season. Keep an eye on mid-caps! 👀',
    sentiment: 'neutral',
    likes: 2341,
    comments: 312,
    shares: 445,
    timestamp: new Date('2024-12-10T22:45:00'),
    hasLiked: false,
  },
];

const mockReferrals: Referral[] = [
  {
    id: 'ref_001',
    referrerId: 'usr_001',
    refereeId: 'usr_002',
    refereeName: 'Sarah Chen',
    refereeAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
    bonusAmount: 25,
    status: 'completed',
    createdAt: new Date('2024-11-20'),
  },
  {
    id: 'ref_002',
    referrerId: 'usr_001',
    refereeId: 'usr_003',
    refereeName: 'Mike Johnson',
    refereeAvatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    bonusAmount: 25,
    status: 'pending',
    createdAt: new Date('2024-12-05'),
  },
];

const mockPortfolio: PortfolioAsset[] = [
  {
    cryptoType: 'BTC',
    amount: 0.5847,
    value: 39678.45,
    allocation: 62.5,
    averageBuyPrice: 62500,
    profitLoss: 3128.45,
    profitLossPercent: 8.56,
  },
  {
    cryptoType: 'ETH',
    amount: 3.245,
    value: 11442.87,
    allocation: 18.0,
    averageBuyPrice: 3200,
    profitLoss: 1055.27,
    profitLossPercent: 10.15,
  },
  {
    cryptoType: 'USDT',
    amount: 5420.50,
    value: 5420.50,
    allocation: 8.5,
    averageBuyPrice: 1,
    profitLoss: 0,
    profitLossPercent: 0,
  },
  {
    cryptoType: 'SOL',
    amount: 35.5,
    value: 6121.98,
    allocation: 9.6,
    averageBuyPrice: 145,
    profitLoss: 973.98,
    profitLossPercent: 18.91,
  },
];

export const useStore = create<AppState>((set, get) => ({
  // Initial State
  user: null,
  isAuthenticated: false,
  wallets: [],
  activeWallet: null,
  orders: [],
  activeOrder: null,
  prices: mockPrices,
  selectedCrypto: 'BTC',
  portfolio: [],
  totalPortfolioValue: 0,
  priceAlerts: [],
  transactions: [],
  socialPosts: mockSocialPosts,
  referrals: [],
  isLoading: false,
  bottomSheetOpen: false,

  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  login: async (email, password) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    set({ 
      user: mockUser, 
      isAuthenticated: true,
      wallets: mockWallets,
      activeWallet: mockWallets[0],
      orders: mockOrders,
      priceAlerts: mockPriceAlerts,
      transactions: mockTransactions,
      portfolio: mockPortfolio,
      totalPortfolioValue: mockPortfolio.reduce((sum, a) => sum + a.value, 0),
      referrals: mockReferrals,
      isLoading: false,
    });
    return true;
  },
  
  logout: () => set({ 
    user: null, 
    isAuthenticated: false,
    wallets: [],
    activeWallet: null,
    orders: [],
    priceAlerts: [],
    transactions: [],
    portfolio: [],
    totalPortfolioValue: 0,
  }),
  
  setWallets: (wallets) => set({ wallets }),
  
  setActiveWallet: (wallet) => set({ activeWallet: wallet }),
  
  setOrders: (orders) => set({ orders }),
  
  createOrder: async (orderData) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 2000));
    const newOrder: Order = {
      ...orderData,
      id: `ord_${Date.now()}`,
      status: orderData.orderType === 'market' ? 'filled' : 'pending',
      filledAmount: orderData.orderType === 'market' ? orderData.amount : 0,
      createdAt: new Date(),
      completedAt: orderData.orderType === 'market' ? new Date() : undefined,
    };
    set(state => ({ 
      orders: [newOrder, ...state.orders],
      activeOrder: newOrder,
      isLoading: false,
    }));
    return newOrder;
  },
  
  updateOrderStatus: (orderId, status) => set(state => ({
    orders: state.orders.map(o => 
      o.id === orderId ? { ...o, status, completedAt: status === 'filled' ? new Date() : o.completedAt } : o
    ),
  })),
  
  setPrices: (prices) => set({ prices }),
  
  setSelectedCrypto: (crypto) => set({ selectedCrypto: crypto }),
  
  addPriceAlert: (alertData) => {
    const newAlert: PriceAlert = {
      ...alertData,
      id: `alert_${Date.now()}`,
      createdAt: new Date(),
    };
    set(state => ({ priceAlerts: [newAlert, ...state.priceAlerts] }));
  },
  
  togglePriceAlert: (alertId) => set(state => ({
    priceAlerts: state.priceAlerts.map(a => 
      a.id === alertId ? { ...a, isActive: !a.isActive } : a
    ),
  })),
  
  deletePriceAlert: (alertId) => set(state => ({
    priceAlerts: state.priceAlerts.filter(a => a.id !== alertId),
  })),
  
  addTransaction: (tx) => set(state => ({
    transactions: [tx, ...state.transactions],
  })),
  
  setSocialPosts: (posts) => set({ socialPosts: posts }),
  
  toggleLikePost: (postId) => set(state => ({
    socialPosts: state.socialPosts.map(p => 
      p.id === postId 
        ? { ...p, hasLiked: !p.hasLiked, likes: p.hasLiked ? p.likes - 1 : p.likes + 1 }
        : p
    ),
  })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setBottomSheetOpen: (open) => set({ bottomSheetOpen: open }),
}));