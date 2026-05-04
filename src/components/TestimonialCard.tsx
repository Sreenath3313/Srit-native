import React from 'react';
import { View, Text, StyleSheet, Dimensions, Platform } from 'react-native';
import { Quote, Star } from 'lucide-react-native';
import { theme } from '../styles/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = Platform.OS === 'web' ? 360 : SCREEN_WIDTH - theme.spacing.md * 3;

interface Testimonial {
  id: string;
  name: string;
  branch: string;
  year: string;
  quote: string;
  rating: number;
  company?: string;
  avatar: string; // We'll render initials instead of emojis for professional look
}

interface Props {
  item: Testimonial;
}

export const TestimonialCard: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.card}>
      {/* Quote mark icon */}
      <View style={styles.quoteIconWrap}>
        <Quote size={28} color={theme.colors.border} />
      </View>

      {/* Stars */}
      <View style={styles.stars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            color={i < item.rating ? '#f59e0b' : theme.colors.border}
            fill={i < item.rating ? '#f59e0b' : 'transparent'}
          />
        ))}
      </View>

      {/* Quote Text */}
      <Text style={styles.quote}>"{item.quote}"</Text>

      {/* Author */}
      <View style={styles.author}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>
            {item.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
          </Text>
        </View>
        <View style={styles.authorInfo}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.meta}>{item.branch} · {item.year}</Text>
        </View>
        
        {item.company && (
          <View style={styles.companyTag}>
            <Text style={styles.companyText}>{item.company}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginRight: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
    position: 'relative',
  },
  quoteIconWrap: {
    position: 'absolute',
    top: 24,
    right: 24,
    opacity: 0.5,
  },
  stars: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
    gap: 4,
  },
  quote: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    lineHeight: 24,
    marginBottom: theme.spacing.xl,
    fontStyle: 'italic',
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.text,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 14,
    color: theme.colors.white,
    fontWeight: theme.typography.weights.bold,
  },
  authorInfo: {
    flex: 1,
  },
  name: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
  },
  meta: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  companyTag: {
    backgroundColor: theme.colors.backgroundNeutral,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  companyText: {
    fontSize: 10,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.textSecondary,
  },
});
