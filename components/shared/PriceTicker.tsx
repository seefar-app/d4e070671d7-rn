import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight, FadeInDown } from 'react-native-reanimated';
import { CryptoPrice, CryptoType } from '@/types';
import { CryptoColors } from '@/constants/Colors';

interface PriceTickerProps {
  price: CryptoPrice;
  onPress?: () => void;
  index?: number;
  compact?: boolean;
}

const cryptoIcons: Record<CryptoType, string> = {
  BTC: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
  ETH: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
  SOL: 'https://cryptologos.cc/logos/solana-sol-logo.png',
  USDT: 'https://cryptologos.cc/logos/tether-usdt-logo.png',
  XRP: 'https://cryptologos.cc/logos/xrp-xrp-logo.png',
  DOGE: 'https://cryptologos.cc/logos/dogecoin-doge-logo.png',
};

export const PriceTicker: React.FC<PriceTickerProps> = ({
  price,
  onPress,
  index = 0,
  compact = false,
}) => {
  const isPositive = price.changePercent24h >= 0;
  
  const formatPrice = (value: number) => {
    if (value >= 1000) {
      return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `$${value.toFixed(value < 1 ? 4 : 2)}`;
  };
  
  const formatChange = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  };
  
  // Mini sparkline
  const renderSparkline = () => {
    if (!price.sparkline || price.sparkline.length === 0) return null;
    
    const min = Math.min(...price.sparkline);
    const max = Math.max(...price.sparkline);
    const range = max - min || 1;
    const width = compact ? 50 : 60;
    const height = compact ? 20 : 30;
    
    const points = price.sparkline.map((val, i) => {
      const x = (i / (price.sparkline.length - 1)) * width;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');
    
    return (
      <View style={{ width, height }}>
        <View style={styles.sparklineContainer}>
          {price.sparkline.slice(0, -1).map((_, i) => {
            const x1 = (i / (price.sparkline.length - 1)) * width;
            const x2 = ((i + 1) / (price.sparkline.length - 1)) * width;
            const y1 = height - ((price.sparkline[i] - min) / range) * height;
            const y2 = height - ((price.sparkline[i + 1] - min) / range) * height;
            
            return (
              <View
                key={i}
                style={{
                  position: 'absolute',
                  left: x1,
                  top: Math.min(y1, y2),
                  width: Math.max(2, Math.abs(x2 - x1)),
                  height: Math.max(2, Math.abs(y2 - y1) + 2),
                  backgroundColor: isPositive ? '#4ade80' : '#f87171',
                  opacity: 0.6,
                  borderRadius: 1,
                }}
              />
            );
          })}
        </View>
      </View>
    );
  };
  
  if (compact) {
    return (
      <Animated.View entering={FadeInRight.delay(index * 50).duration(300)}>
        <Pressable onPress={onPress} style={styles.compactContainer}>
          <Image 
            source={{ uri: cryptoIcons[price.symbol] }}
            style={styles.compactIcon}
            contentFit="contain"
          />
          <View style={styles.compactInfo}>
            <Text style={styles.compactSymbol}>{price.symbol}</Text>
            <Text style={styles.compactPrice}>{formatPrice(price.price)}</Text>
          </View>
          <View style={[
            styles.compactChange,
            { backgroundColor: isPositive ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)' }
          ]}>
            <Text style={[styles.compactChangeText, { color: isPositive ? '#4ade80' : '#f87171' }]}>
              {formatChange(price.changePercent24h)}
            </Text>
          </View>
        </Pressable>
      </Animated.View>
    );
  }
  
  return (
    <Animated.View entering={FadeInDown.delay(index * 80).duration(400)}>
      <Pressable onPress={onPress} style={styles.container}>
        <View style={styles.leftSection}>
          <View style={[styles.iconContainer, { backgroundColor: `${CryptoColors[price.symbol]}20` }]}>
            <Image 
              source={{ uri: cryptoIcons[price.symbol] }}
              style={styles.icon}
              contentFit="contain"
            />
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.symbol}>{price.symbol}</Text>
            <Text style={styles.name}>{price.name}</Text>
          </View>
        </View>
        
        <View style={styles.centerSection}>
          {renderSparkline()}
        </View>
        
        <View style={styles.rightSection}>
          <Text style={styles.price}>{formatPrice(price.price)}</Text>
          <View style={styles.changeContainer}>
            <Ionicons 
              name={isPositive ? 'trending-up' : 'trending-down'} 
              size={14} 
              color={isPositive ? '#4ade80' : '#f87171'}
            />
            <Text style={[styles.change, { color: isPositive ? '#4ade80' : '#f87171' }]}>
              {formatChange(price.changePercent24h)}
            </Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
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
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 28,
    height: 28,
  },
  nameContainer: {
    marginLeft: 12,
  },
  symbol: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  name: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
  },
  sparklineContainer: {
    position: 'relative',
  },
  rightSection: {
    alignItems: 'flex-end',
    flex: 1,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  change: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
  },
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#0f172a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginRight: 10,
    minWidth: 150,
  },
  compactIcon: {
    width: 24,
    height: 24,
  },
  compactInfo: {
    marginLeft: 10,
    flex: 1,
  },
  compactSymbol: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  compactPrice: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  compactChange: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  compactChangeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});