import React, { useRef, useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, Animated, Pressable, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Compass, BookOpen, Cpu, ShieldAlert, Star, Users, Presentation, TrendingUp, ChevronRight } from 'lucide-react-native';
import { theme } from '../styles/theme';
import { SearchBar } from '../components/SearchBar';
import { FilterTabs } from '../components/FilterTabs';
import { departments } from '../data/departments';

const IS_WEB = Platform.OS === 'web';

const FILTER_TABS = [
  { id: 'all', label: 'All', icon: <Compass size={14} color={theme.colors.textSecondary} /> },
  { id: 'engineering', label: 'Engineering', icon: <BookOpen size={14} color={theme.colors.textSecondary} /> },
  { id: 'core', label: 'Core Science', icon: <ShieldAlert size={14} color={theme.colors.textSecondary} /> },
  { id: 'emerging', label: 'Emerging Tech', icon: <Cpu size={14} color={theme.colors.textSecondary} /> },
];

const DEPT_CATEGORY: Record<string, string> = {
  cse: 'engineering',
  csm: 'emerging',
  cad: 'emerging',
  ece: 'engineering',
  eee: 'engineering',
  mec: 'core',
  civ: 'core',
};

const DEPT_RATINGS: Record<string, number> = {
  cse: 4.9, csm: 4.8, cad: 4.7, ece: 4.6, eee: 4.5, mec: 4.4, civ: 4.3,
};

const TOP_RATED = ['cse', 'csm', 'cad'];

// Animated press-scale card
const ScaleCard: React.FC<{ onPress: () => void; children: React.ReactNode; style?: any }> = ({ onPress, children, style }) => {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
};

export const DepartmentsScreen: React.FC<any> = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    return departments.filter(d => {
      const matchCat = activeFilter === 'all' || DEPT_CATEGORY[d.id] === activeFilter;
      const matchSearch = !search ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.shortName.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, activeFilter]);

  return (
    <View style={s.container}>
      <SafeAreaView edges={['top']} style={s.safeArea}>
        <View style={s.contentWrapper}>
          <View style={s.header}>
            <View>
              <Text style={s.headerTitle}>Departments</Text>
              <Text style={s.headerSubtitle}>Explore academic programs</Text>
            </View>
            <View style={s.headerCountBadge}>
              <Text style={s.headerCountText}>{departments.length}</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} style={s.scroll}>
        <View style={s.contentWrapper}>
          
          {/* Search & Filters */}
          <View style={s.controlsWrap}>
            <SearchBar
              placeholder="Search departments..."
              value={search}
              onChangeText={setSearch}
            />
            <FilterTabs
              tabs={FILTER_TABS}
              activeTab={activeFilter}
              onTabChange={setActiveFilter}
            />
          </View>

          {/* Department list */}
          <View style={s.list}>
            {filtered.length === 0 ? (
              <View style={s.emptyState}>
                <Search size={48} color={theme.colors.border} />
                <Text style={s.emptyTitle}>No departments found</Text>
                <Text style={s.emptyDesc}>Try adjusting your search or filters.</Text>
              </View>
            ) : (
              <View style={s.grid}>
                {filtered.map((dept) => {
                  const isTopRated = TOP_RATED.includes(dept.id);
                  const rating = DEPT_RATINGS[dept.id] ?? 4.5;

                  return (
                    <View key={dept.id} style={s.gridItem}>
                      <ScaleCard
                        onPress={() => navigation.navigate('DepartmentDetails', { id: dept.id })}
                        style={s.cardWrap}
                      >
                        <View style={s.card}>
                          {/* Top image strip */}
                          <View style={s.cardImageWrap}>
                            <Image source={{ uri: dept.image }} style={s.cardImage} />
                            {/* Short name badge */}
                            <View style={s.shortBadge}>
                              <Text style={s.shortBadgeText}>{dept.shortName}</Text>
                            </View>
                            {/* Top rated badge */}
                            {isTopRated && (
                              <View style={s.topRatedBadge}>
                                <Star size={10} color="#f59e0b" fill="#f59e0b" />
                                <Text style={s.topRatedText}>Top Rated</Text>
                              </View>
                            )}
                          </View>

                          {/* Body */}
                          <View style={s.cardBody}>
                            <Text style={s.cardTitle}>{dept.name}</Text>
                            
                            <View style={s.starsRow}>
                              <Star size={14} color="#f59e0b" fill="#f59e0b" />
                              <Text style={s.ratingText}>{rating.toFixed(1)}</Text>
                            </View>
                            
                            <Text style={s.cardDesc} numberOfLines={2}>{dept.overview}</Text>

                            {/* Stats row */}
                            <View style={s.statsRow}>
                              <View style={s.statPill}>
                                <Users size={12} color={theme.colors.textSecondary} />
                                <Text style={s.statPillText}>{dept.studentsCount}</Text>
                              </View>
                              <View style={s.statPill}>
                                <Presentation size={12} color={theme.colors.textSecondary} />
                                <Text style={s.statPillText}>{dept.facultyCount}</Text>
                              </View>
                              <View style={s.statPillOrange}>
                                <TrendingUp size={12} color={theme.colors.primary} />
                                <Text style={s.statPillTextOrange}>{dept.placementStats.rate}</Text>
                              </View>
                            </View>

                            <View style={s.divider} />

                            {/* CTA */}
                            <View style={s.exploreRow}>
                              <Text style={s.exploreText}>View Program</Text>
                              <ChevronRight size={16} color={theme.colors.textSecondary} />
                            </View>
                          </View>
                        </View>
                      </ScaleCard>
                    </View>
                  );
                })}
              </View>
            )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 16,
  },
  headerTitle: { fontFamily: theme.typography.fonts.extrabold, fontSize: 24, color: theme.colors.text, letterSpacing: -0.5 },
  headerSubtitle: { fontFamily: theme.typography.fonts.regular, fontSize: 13, color: theme.colors.textMuted, marginTop: 2 },
  headerCountBadge: {
    backgroundColor: theme.colors.backgroundNeutral,
    width: 36, height: 36,
    borderRadius: 18,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  headerCountText: { fontFamily: theme.typography.fonts.bold, color: theme.colors.text, fontSize: 14 },

  controlsWrap: { backgroundColor: theme.colors.white, paddingBottom: 8 },

  list: { padding: theme.spacing.md, marginTop: 8 },
  grid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginHorizontal: -8 // Compensate for item padding
  },
  gridItem: {
    width: IS_WEB ? '33.333%' : '100%',
    minWidth: 280, // Prevent items getting too narrow on medium screens
    padding: 8,
  },

  // Empty state
  emptyState: { alignItems: 'center', paddingVertical: 80, gap: 12 },
  emptyTitle: { fontFamily: theme.typography.fonts.semibold, fontSize: 18, color: theme.colors.text },
  emptyDesc: { fontFamily: theme.typography.fonts.regular, fontSize: 14, color: theme.colors.textMuted },

  // Card
  cardWrap: { borderRadius: theme.borderRadius.lg },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
    ...(IS_WEB && { cursor: 'pointer' }),
  },
  cardImageWrap: { height: 140, position: 'relative' },
  cardImage: { width: '100%', height: '100%' },
  shortBadge: {
    position: 'absolute',
    bottom: 12, left: 12,
    backgroundColor: theme.colors.text,
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 6,
  },
  shortBadgeText: { fontFamily: theme.typography.fonts.bold, color: '#fff', fontSize: 11, letterSpacing: 0.5 },
  topRatedBadge: {
    position: 'absolute',
    top: 12, right: 12,
    backgroundColor: theme.colors.white,
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1, borderColor: theme.colors.borderLight,
  },
  topRatedText: { fontFamily: theme.typography.fonts.semibold, color: theme.colors.text, fontSize: 10 },
  cardBody: { padding: 16 },
  cardTitle: { fontFamily: theme.typography.fonts.bold, fontSize: 16, color: theme.colors.text, lineHeight: 22, marginBottom: 4 },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  ratingText: { fontFamily: theme.typography.fonts.semibold, fontSize: 12, color: theme.colors.textSecondary },
  cardDesc: { fontFamily: theme.typography.fonts.regular, fontSize: 13, color: theme.colors.textMuted, lineHeight: 20, marginBottom: 16 },
  
  statsRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 16 },
  statPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: theme.colors.backgroundNeutral,
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1, borderColor: theme.colors.border,
  },
  statPillText: { fontFamily: theme.typography.fonts.medium, fontSize: 11, color: theme.colors.textSecondary },
  statPillOrange: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1, borderColor: '#ffedd5',
  },
  statPillTextOrange: { fontFamily: theme.typography.fonts.semibold, fontSize: 11, color: theme.colors.primary },

  divider: { height: 1, backgroundColor: theme.colors.borderLight, marginBottom: 12 },
  exploreRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exploreText: { fontFamily: theme.typography.fonts.semibold, fontSize: 13, color: theme.colors.text },
});
