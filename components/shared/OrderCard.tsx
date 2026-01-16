import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Order } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { format } from 'date-fns';
import { CryptoColors, StatusColors } from '@/constants/Colors';

interface OrderCardProps {
  order: Order;
  onPress?: () => void;
  index?: number;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onPress, index = 0 }) => {
  const isBuy = order.type === 'buy';
  
  const getBadgeVariant = (status: Order['status']) => {
    switch (status) {
      case 'filled': return 'success';
      case 'pending': return 'warning';
      case 'processing': return 'info';
      case 'cancelled':
      case 'expired': return 'default';
      case 'failed': return 'error';
      default: return 'default';
    }
  };
  
  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  
  return (
    <Animated.View entering={FadeInRight.delay(index * 80).duration(400)}>
      <Pressable onPress={onPress} style={styles.container}>
        <View style={styles.leftSection}>
          <View style={[
            styles.typeIcon,
            { backgroundColor: isBuy ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)' }
          ]}>
            <Ionicons 
              name={isBuy ? 'arrow-down' : 'arrow-up'} 
              size={20} 
              color={isBuy ? '#4ade80' : '#f87171'}
            />
          </View>
          <View style={styles.orderInfo}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderType}>
                {isBuy ? 'Buy' : 'Sell'} {order.cryptoType}
              </Text>
              <Badge 
                label={order.status.charAt(0).toUpperCase() + order.status.slice(1)} 
                variant={getBadgeVariant(order.status)}
                size="sm"
              />
            </View>
            <Text style={styles.orderMeta}>
              {order.orderType.charAt(0).toUpperCase() + order.orderType.slice(1)} Order • {format(order.createdAt, 'MMM d, HH:mm')}
            </Text>
          </View>
        </View>
        
        <View style={styles.rightSection}>
          <Text style={styles.amount}>
            {order.amount} {order.cryptoType}
          </Text>
          <Text style={styles.total}>{formatCurrency(order.totalPrice)}</Text>
        </View>
        
        <Ionicons name="chevron-forward" size={18} color="#64748b" />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 10,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  typeIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderInfo: {
    marginLeft: 12,
    flex: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  orderType: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  orderMeta: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  rightSection: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  amount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  total: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
});