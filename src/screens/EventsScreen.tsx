import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, Clock, MapPin, Wrench, Mic2, PartyPopper, Zap, ChevronRight } from 'lucide-react-native';
import { theme } from '../styles/theme';
import { events } from '../data/events';

const IS_WEB = Platform.OS === 'web';

const CATEGORY_COLORS: Record<string, string> = {
  Workshop: '#ea580c',
  Seminar: '#8b5cf6',
  Festival: '#10b981',
  Challenge: '#ef4444',
};

const CATEGORY_ICONS: Record<string, any> = {
  Workshop: Wrench,
  Seminar: Mic2,
  Festival: PartyPopper,
  Challenge: Zap,
};

const ALL_CATS = ['All', 'Workshop', 'Seminar', 'Festival', 'Challenge'];

export const EventsScreen: React.FC<any> = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? events
    : events.filter(e => e.category === activeFilter);

  return (
    <View style={s.container}>
      <SafeAreaView edges={['top']} style={s.safeArea}>
        <View style={s.contentWrapper}>
          <View style={s.header}>
            <View>
              <Text style={s.headerTitle}>Campus Life</Text>
              <Text style={s.headerSubtitle}>Discover upcoming events and activities</Text>
            </View>
            <View style={s.countBadge}>
              <Text style={s.countText}>{filtered.length}</Text>
            </View>
          </View>

          {/* Filter chips */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
            {ALL_CATS.map(cat => {
              const Icon = CATEGORY_ICONS[cat];
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setActiveFilter(cat)}
                  style={[s.chip, activeFilter === cat && s.chipActive]}
                  activeOpacity={0.75}
                >
                  {cat !== 'All' && <Icon size={14} color={activeFilter === cat ? '#fff' : theme.colors.textSecondary} />}
                  <Text style={[s.chipLabel, activeFilter === cat && s.chipLabelActive]}>{cat}</Text>
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} style={s.scroll}>
        <View style={s.contentWrapper}>
          {/* Events list */}
          <View style={s.list}>
            {filtered.map((ev, index) => {
              const color = CATEGORY_COLORS[ev.category] ?? theme.colors.primary;
              const Icon = CATEGORY_ICONS[ev.category] ?? Calendar;
              
              return (
                <View key={ev.id} style={s.card}>
                  {/* Image */}
                  <View style={s.imageWrap}>
                    <Image source={{ uri: ev.image }} style={s.image} />
                    <LinearGradient
                      colors={['transparent', 'rgba(0,0,0,0.4)']}
                      style={StyleSheet.absoluteFillObject}
                    />
                    <View style={s.categoryBadge}>
                      <Icon size={12} color={theme.colors.text} />
                      <Text style={s.categoryText}>{ev.category}</Text>
                    </View>
                  </View>

                  {/* Details */}
                  <View style={s.details}>
                    <View style={s.dateRow}>
                      <View style={s.metaItem}>
                        <Calendar size={14} color={theme.colors.textSecondary} />
                        <Text style={s.dateText}>{ev.date}</Text>
                      </View>
                      <View style={s.metaItem}>
                        <Clock size={14} color={theme.colors.textSecondary} />
                        <Text style={s.timeText}>{ev.time}</Text>
                      </View>
                    </View>
                    
                    <Text style={s.title}>{ev.title}</Text>
                    
                    <View style={s.locationRow}>
                      <MapPin size={14} color={theme.colors.textMuted} />
                      <Text style={s.location} numberOfLines={1}>{ev.location}</Text>
                    </View>
                    
                    <Text style={s.desc} numberOfLines={IS_WEB ? 2 : 3}>{ev.description}</Text>

                    <View style={s.divider} />
                    
                    <View style={s.exploreRow}>
                      <Text style={s.exploreText}>View Details</Text>
                      <ChevronRight size={16} color={theme.colors.textSecondary} />
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundAlt },
  scroll: { flex: 1 },
  contentWrapper: {
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  safeArea: {
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
    ...(IS_WEB && { position: 'sticky' as any, top: 0, zIndex: 100 }),
  },
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md, paddingTop: 16, paddingBottom: 8,
  },
  headerTitle: { fontSize: 24, fontWeight: '800', color: theme.colors.text, letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 13, color: theme.colors.textMuted, marginTop: 2 },
  countBadge: {
    backgroundColor: theme.colors.backgroundNeutral, width: 36, height: 36,
    borderRadius: 18, justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: theme.colors.border,
  },
  countText: { color: theme.colors.text, fontSize: 14, fontWeight: '700' },
  chips: { paddingHorizontal: theme.spacing.md, paddingVertical: 12, gap: 8 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.white,
    borderWidth: 1, borderColor: theme.colors.border,
  },
  chipActive: { backgroundColor: theme.colors.text, borderColor: theme.colors.text },
  chipLabel: { fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary },
  chipLabelActive: { color: '#fff' },
  
  list: { 
    padding: theme.spacing.md, 
    flexDirection: IS_WEB ? 'row' : 'column',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    width: IS_WEB ? '48%' as any : '100%',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1, borderColor: theme.colors.border,
    ...theme.shadows.sm,
    ...(IS_WEB && { cursor: 'pointer' }),
  },
  imageWrap: { height: 180, position: 'relative' },
  image: { width: '100%', height: '100%' },
  categoryBadge: {
    position: 'absolute', top: 16, left: 16,
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.white,
    ...theme.shadows.sm,
  },
  categoryText: { color: theme.colors.text, fontSize: 12, fontWeight: '700' },
  details: { padding: 20 },
  dateRow: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dateText: { fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary },
  timeText: { fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary },
  title: { fontSize: 18, fontWeight: '800', color: theme.colors.text, lineHeight: 24, marginBottom: 8 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  location: { fontSize: 13, color: theme.colors.textMuted, fontWeight: '500' },
  desc: { fontSize: 14, color: theme.colors.textSecondary, lineHeight: 22 },
  
  divider: { height: 1, backgroundColor: theme.colors.borderLight, marginVertical: 16 },
  exploreRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exploreText: { fontSize: 14, fontWeight: '600', color: theme.colors.text },
});
