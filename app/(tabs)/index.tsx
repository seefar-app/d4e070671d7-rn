import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  RefreshControl,
  Pressable,
  Dimensions 
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
  FadeInDown, 
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence 
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PortfolioCard } from '@/components/shared/PortfolioCard';
import { PriceTicker } from '@/components/shared/PriceTicker';
import { QuickActionButton } from '@/components/shared/QuickActionButton';
import { useStore } from '@/store/useStore';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, prices, portfolio, totalPortfolioValue, orders, wallets } = useStore();
  
  const [refreshing, setRefreshing] = React.useState(false);
  
  // Live indicator animation
  const liveOpacity = useSharedValue(1);
  
  useEffect(() => {
    liveOpacity.value = withRepeat(
      withSequence(
        withTiming(0.4, { duration: 800 }),
        withTiming(1, { duration: 800 })
      ),
      -1,
      true
    );
  }, []);
  
  const liveStyle = useAnimatedStyle(() => ({
    opacity: liveOpacity.value,
  }));
  
  const onRefresh = async () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Simulate refresh
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };
  
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };
  
  // Calculate total change
  const totalChange = portfolio.reduce((sum, asset) => sum + asset.profitLoss, 0);
  const totalChangePercent = totalPortfolioValue > 0 
    ? (totalChange / (totalPortfolioValue - totalChange)) * 100 
    : 0;
  
  // Get recent orders
  const recentOrders = orders.slice(0, 3);
  
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            tintColor="#f59e0b"
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user?.fullName?.split(' ')[0] || 'Trader'}</Text>
          </View>
          <View style={styles.headerRight}>
            <Pressable style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color="#f1f5f9" />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationCount}>3</Text>
              </View>
            </Pressable>
            <Avatar 
              source={user?.avatar} 
              name={user?.fullName}
              size="md"
              showBorder
            />
          </View>
        </View>
        
        {/* Live Market Badge */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.liveContainer}>
          <Animated.View style={[styles.liveDot, liveStyle]} />
          <Text style={styles.liveText}>Markets Open • Live Prices</Text>
        </Animated.View>
        
        {/* Portfolio Card */}
        <View style={styles.section}>
          <PortfolioCard
            totalValue={totalPortfolioValue}
            totalChange={totalChange}
            totalChangePercent={totalChangePercent}
            assets={portfolio}
            onPress={() => {}}
          />
        </View>
        
        {/* Quick Actions */}
        <Animated.View 
          entering={FadeInDown.delay(200).duration(400)} 
          style={styles.quickActions}
        >
          <QuickActionButton 
            icon="arrow-down" 
            label="Buy" 
            onPress={() => router.push('/(tabs)/trade')}
            variant="buy"
            index={0}
          />
          <QuickActionButton 
            icon="arrow-up" 
            label="Sell" 
            onPress={() => router.push('/(tabs)/trade')}
            variant="sell"
            index={1}
          />
          <QuickActionButton 
            icon="paper-plane" 
            label="Send" 
            onPress={() => router.push('/wallet/send')}
            variant="send"
            index={2}
          />
          <QuickActionButton 
            icon="download" 
            label="Receive" 
            onPress={() => {}}
            variant="receive"
            index={3}
          />
        </Animated.View>
        
        {/* Price Tickers - Horizontal Scroll */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Market Overview</Text>
            <Pressable onPress={() => router.push('/(tabs)/trade')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tickerScroll}
          >
            {prices.map((price, index) => (
              <PriceTicker 
                key={price.symbol}
                price={price}
                onPress={() => router.push('/(tabs)/trade')}
                index={index}
                compact
              />
            ))}
          </ScrollView>
        </Animated.View>
        
        {/* Your Holdings */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Holdings</Text>
            <Badge label={`${portfolio.length} Assets`} variant="premium" size="sm" />
          </View>
          
          {portfolio.map((asset, index) => {
            const priceData = prices.find(p => p.symbol === asset.cryptoType);
            return (
              <Card key={asset.cryptoType} variant="default" index={index} style={styles.holdingCard}>
                <View style={styles.holdingContent}>
                  <View style={styles.holdingLeft}>
                    <View style={[
                      styles.holdingIcon,
                      { backgroundColor: asset.profitLossPercent >= 0 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)' }
                    ]}>
                      <Text style={styles.holdingSymbol}>{asset.cryptoType}</Text>
                    </View>
                    <View>
                      <Text style={styles.holdingName}>{priceData?.name || asset.cryptoType}</Text>
                      <Text style={styles.holdingAmount}>{asset.amount.toFixed(4)} {asset.cryptoType}</Text>
                    </View>
                  </View>
                  <View style={styles.holdingRight}>
                    <Text style={styles.holdingValue}>
                      ${asset.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </Text>
                    <View style={styles.holdingChangeRow}>
                      <Ionicons 
                        name={asset.profitLossPercent >= 0 ? 'trending-up' : 'trending-down'} 
                        size={14} 
                        color={asset.profitLossPercent >= 0 ? '#4ade80' : '#f87171'}
                      />
                      <Text style={[
                        styles.holdingChange,
                        { color: asset.profitLossPercent >= 0 ? '#4ade80' : '#f87171' }
                      ]}>
                        {asset.profitLossPercent >= 0 ? '+' : ''}{asset.profitLossPercent.toFixed(2)}%
                      </Text>
                    </View>
                  </View>
                </View>
              </Card>
            );
          })}
        </Animated.View>
        
        {/* Recent Activity */}
        <Animated.View entering={FadeInDown.delay(500).duration(400)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <Pressable onPress={() => {}}>
              <Text style={styles.seeAll}>View All</Text>
            </Pressable>
          </View>
          
          {recentOrders.length > 0 ? (
            recentOrders.map((order, index) => (
              <Pressable 
                key={order.id}
                onPress={() => router.push(`/order/${order.id}`)}
                style={styles.activityItem}
              >
                <View style={[
                  styles.activityIcon,
                  { backgroundColor: order.type === 'buy' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)' }
                ]}>
                  <Ionicons 
                    name={order.type === 'buy' ? 'arrow-down' : 'arrow-up'} 
                    size={18} 
                    color={order.type === 'buy' ? '#4ade80' : '#f87171'}
                  />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>
                    {order.type === 'buy' ? 'Bought' : 'Sold'} {order.cryptoType}
                  </Text>
                  <Text style={styles.activityTime}>
                    {new Date(order.createdAt).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Text>
                </View>
                <View style={styles.activityRight}>
                  <Text style={styles.activityAmount}>
                    {order.amount} {order.cryptoType}
                  </Text>
                  <Badge 
                    label={order.status} 
                    variant={order.status === 'filled' ? 'success' : 'warning'}
                    size="sm"
                  />
                </View>
              </Pressable>
            ))
          ) : (
            <Card variant="default">
              <View style={styles.emptyState}>
                <Ionicons name="time-outline" size={48} color="#334155" />
                <Text style={styles.emptyTitle}>No recent activity</Text>
                <Text style={styles.emptyDescription}>
                  Your trading activity will appear here
                </Text>
              </View>
            </Card>
          )}
        </Animated.View>
        
        {/* Bottom padding for tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  headerLeft: {},
  greeting: {
    fontSize: 14,
    color: '#64748b',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f1f5f9',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ef4444',
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationCount: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
  },
  liveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4ade80',
  },
  liveText: {
    fontSize: 13,
    color: '#4ade80',
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  seeAll: {
    fontSize: 14,
    color: '#f59e0b',
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  tickerScroll: {
    paddingRight: 20,
  },
  holdingCard: {
    marginBottom: 10,
  },
  holdingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  holdingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  holdingIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  holdingSymbol: {
    fontSize: 12,
    fontWeight: '800',
    color: '#f59e0b',
  },
  holdingName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  holdingAmount: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  holdingRight: {
    alignItems: 'flex-end',
  },
  holdingValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  holdingChangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  holdingChange: {
    fontSize: 13,
    fontWeight: '600',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 10,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  activityTime: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  activityRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  activityAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    marginTop: 12,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
    textAlign: 'center',
  },
});