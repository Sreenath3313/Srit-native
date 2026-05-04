import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Event } from '../data/events';
import { theme } from '../styles/theme';

interface Props {
  event: Event;
  onPress?: (id: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Workshop: '#f97316',
  Seminar: '#8b5cf6',
  Festival: '#10b981',
  Challenge: '#ef4444',
};

export const EventCard: React.FC<Props> = ({ event, onPress }) => {
  const color = CATEGORY_COLORS[event.category] ?? theme.colors.primary;

  return (
    <Pressable
      style={styles.card}
      onPress={() => onPress && onPress(event.id)}
      disabled={!onPress}
    >
      <Image source={{ uri: event.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View style={[styles.categoryBadge, { backgroundColor: color + '18', borderColor: color + '44' }]}>
            <Text style={[styles.category, { color }]}>{event.category}</Text>
          </View>
          <Text style={styles.date}>{event.date}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>{event.title}</Text>
        <Text style={styles.infoText}>🕒 {event.time}</Text>
        <Text style={styles.infoText}>📍 {event.location}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    ...theme.shadows.card,
  },
  image: {
    width: '100%',
    height: 160,
  },
  content: {
    padding: theme.spacing.md,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.xs,
    borderWidth: 1,
  },
  category: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  date: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
  },
  title: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    lineHeight: 22,
  },
  infoText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
  },
});
