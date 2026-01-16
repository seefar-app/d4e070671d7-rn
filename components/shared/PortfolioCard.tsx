import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { PortfolioAsset } from '@/types';

interface PortfolioCardProps {
  totalValue: number;
  totalChange: number;
  totalChangePercent: number;
  assets: PortfolioAsset[];
  onPress?: () => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  totalValue,
  totalChange,
  totalChangePercent,
  assets,
  onPress,
}) => {
  const isPositive = totalChangePercent >= 0;
  
  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  
  return (
    <Animated.View entering={FadeInDown.duration(500)}>
      <Pressable onPress={onPress}>
        <LinearGradient
          colors={['#d97706', '#f59e0b', '#fbbf24']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.container}
        >
          {/* Decorative elements */}
          <View style={styles.decorCircle1} />
          <View style={styles.decorCircle2} />
          
          <View style={styles.header}>
            <View>
              <Text style={styles.label}>Total Portfolio Value</Text>
              <Text style={styles.value}>{formatCurrency(totalValue)}</Text>
            </View>
            <View style={styles.changeContainer}>
              <Ionicons 
                name={isPositive ? 'arrow-up' : 'arrow-down'} 
                size={16} 
                color={isPositive ? '#dcfce7' : '#fecaca'}
              />
              <Text style={[styles.changeText, { color: isPositive ? '#dcfce7' : '#fecaca' }]}>
                {isPositive ? '+' : ''}{totalChangePercent.toFixed(2)}%
              </Text>
            </View>
          </View>
          
          <View style={styles.profitRow}>
            <Text style={styles.profitLabel}>
              {isPositive ? 'Profit' : 'Loss'} (24h)
            </Text>
            <Text style={styles.profitValue}>
              {isPositive ? '+' : ''}{formatCurrency(totalChange)}
            </Text>
          </View>
          
          {/* Asset allocation bar */}
          <View style={styles.allocationContainer}>
            <Text style={styles.allocationLabel}>Asset Allocation</Text>
            <View style={styles.allocationBar}>
              {assets.slice(0, 4).map((asset, index) => (
                <View
                  key={asset.cryptoType}
                  style={[
                    styles.allocationSegment,
                    { 
                      width: `${asset.allocation}%`,
                      backgroundColor: index === 0 ? '#fff' : 
                                       index === 1 ? 'rgba(255,255,255,0.7)' :
                                       index === 2 ? 'rgba(255,255,255,0.5)' :
                                       'rgba(255,255,255,0.3)',
                    },
                  ]}
                />
              ))}
            </View>
            <View style={styles.legendContainer}>
              {assets.slice(0, 4).map((asset, index) => (
                <View key={asset.cryptoType} style={styles.legendItem}>
                  <View style={[
                    styles.legendDot,
                    { 
                      backgroundColor: index === 0 ? '#fff' : 
                                       index === 1 ? 'rgba(255,255,255,0.7)' :
                                       index === 2 ? 'rgba(255,255,255,0.5)' :
                                       'rgba(255,255,255,0.3)',
                    },
                  ]} />
                  <Text style={styles.legendText}>{asset.cryptoType}</Text>
                </View>
              ))}
            </View>
          </View>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  decorCircle1: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  decorCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  value: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    marginTop: 4,
    letterSpacing: -1,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  changeText: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
  },
  profitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  profitLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  profitValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  allocationContainer: {
    marginTop: 20,
  },
  allocationLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 8,
  },
  allocationBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  allocationSegment: {
    height: '100%',
  },
  legendContainer: {
    flexDirection: 'row',
    marginTop: 10,
    flexWrap: 'wrap',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
  },
});