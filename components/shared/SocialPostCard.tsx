import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { SocialPost } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { formatDistanceToNow } from 'date-fns';
import * as Haptics from 'expo-haptics';

interface SocialPostCardProps {
  post: SocialPost;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onPress?: () => void;
  index?: number;
}

export const SocialPostCard: React.FC<SocialPostCardProps> = ({
  post,
  onLike,
  onComment,
  onShare,
  onPress,
  index = 0,
}) => {
  const getSentimentBadge = () => {
    switch (post.sentiment) {
      case 'bullish':
        return <Badge label="🚀 Bullish" variant="success" size="sm" />;
      case 'bearish':
        return <Badge label="📉 Bearish" variant="error" size="sm" />;
      default:
        return <Badge label="📊 Neutral" variant="default" size="sm" />;
    }
  };
  
  const handleLike = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onLike?.();
  };
  
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };
  
  return (
    <Animated.View entering={FadeInUp.delay(index * 100).duration(400)}>
      <Pressable onPress={onPress} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Avatar source={post.userAvatar} size="md" />
            <View style={styles.userMeta}>
              <View style={styles.usernameRow}>
                <Text style={styles.username}>{post.username}</Text>
                {post.isVerified && (
                  <Ionicons name="checkmark-circle" size={16} color="#d97706" />
                )}
              </View>
              <Text style={styles.timestamp}>
                {formatDistanceToNow(post.timestamp, { addSuffix: true })}
              </Text>
            </View>
          </View>
          {getSentimentBadge()}
        </View>
        
        {/* Content */}
        <Text style={styles.content}>{post.content}</Text>
        
        {/* Crypto mention tag */}
        {post.cryptoMention && (
          <View style={styles.mentionTag}>
            <Text style={styles.mentionText}>${post.cryptoMention}</Text>
          </View>
        )}
        
        {/* Actions */}
        <View style={styles.actions}>
          <Pressable onPress={handleLike} style={styles.actionButton}>
            <Ionicons 
              name={post.hasLiked ? 'heart' : 'heart-outline'} 
              size={20} 
              color={post.hasLiked ? '#f87171' : '#64748b'}
            />
            <Text style={[styles.actionText, post.hasLiked && styles.likedText]}>
              {formatNumber(post.likes)}
            </Text>
          </Pressable>
          
          <Pressable onPress={onComment} style={styles.actionButton}>
            <Ionicons name="chatbubble-outline" size={20} color="#64748b" />
            <Text style={styles.actionText}>{formatNumber(post.comments)}</Text>
          </Pressable>
          
          <Pressable onPress={onShare} style={styles.actionButton}>
            <Ionicons name="share-outline" size={20} color="#64748b" />
            <Text style={styles.actionText}>{formatNumber(post.shares)}</Text>
          </Pressable>
          
          <Pressable style={styles.actionButton}>
            <Ionicons name="bookmark-outline" size={20} color="#64748b" />
          </Pressable>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0f172a',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userMeta: {
    marginLeft: 12,
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  username: {
    fontSize: 15,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  timestamp: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  content: {
    fontSize: 15,
    color: '#e2e8f0',
    lineHeight: 22,
    marginBottom: 12,
  },
  mentionTag: {
    backgroundColor: 'rgba(217, 119, 6, 0.15)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  mentionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fbbf24',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  actionText: {
    fontSize: 13,
    color: '#64748b',
    marginLeft: 6,
    fontWeight: '500',
  },
  likedText: {
    color: '#f87171',
  },
});