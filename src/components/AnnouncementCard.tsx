import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { ChevronRight, Megaphone, Calendar, Trophy, Building } from 'lucide-react-native';
import { theme } from '../styles/theme';

interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  isNew?: boolean;
  category?: string;
  iconType?: 'announcement' | 'event' | 'achievement' | 'facility';
}

interface Props {
  item: Announcement;
  onPress?: () => void;
}

export const AnnouncementCard: React.FC<Props> = ({ item, onPress }) => {
  const getIcon = () => {
    switch (item.iconType) {
      case 'event': return <Calendar size={20} color={theme.colors.primary} />;
      case 'achievement': return <Trophy size={20} color={theme.colors.primary} />;
      case 'facility': return <Building size={20} color={theme.colors.primary} />;
      default: return <Megaphone size={20} color={theme.colors.primary} />;
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <View style={styles.iconCircle}>
        {getIcon()}
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          {item.isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
        </View>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.footer}>
          {item.category && (
            <Text style={styles.categoryText}>{item.category}  ·  </Text>
          )}
          <Text style={styles.date}>{item.date}</Text>
        </View>
      </View>

      {onPress && (
        <ChevronRight size={20} color={theme.colors.textMuted} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
    gap: 14,
    ...(Platform.OS === 'web' && { cursor: 'pointer' }),
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primarySoft,
    borderWidth: 1,
    borderColor: '#ffedd5',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  content: {
    flex: 1,
    gap: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    lineHeight: 22,
  },
  newBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: theme.typography.weights.bold,
  },
  description: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.textSecondary,
  },
  date: {
    fontSize: 12,
    color: theme.colors.textMuted,
  },
});
