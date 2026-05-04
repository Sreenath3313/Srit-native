import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, Platform, Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Users, Presentation, TrendingUp, Building, MapPin, Target, Zap, Clock, ShieldCheck } from 'lucide-react-native';
import { theme } from '../styles/theme';
import { departments } from '../data/departments';

const IS_WEB = Platform.OS === 'web';
const TABS = ['Overview', 'Courses', 'Faculty', 'Labs', 'Placements'] as const;
type Tab = typeof TABS[number];

const DEPT_COLORS: Record<string, string> = {
  cse: '#ea580c',
  csm: '#8b5cf6',
  cad: '#0284c7',
  ece: '#059669',
  eee: '#d97706',
  mec: '#dc2626',
  civ: '#475569',
};

const COURSES: Record<string, string[]> = {
  cse: ['Data Structures & Algorithms', 'Operating Systems', 'Database Management', 'Computer Networks', 'Software Engineering', 'Machine Learning'],
  csm: ['Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Reinforcement Learning', 'AI Ethics', 'Big Data Analytics'],
  cad: ['Data Mining', 'Statistical Learning', 'Data Visualization', 'Predictive Modeling', 'Cloud Data Engineering', 'Business Intelligence'],
  ece: ['Digital Electronics', 'Signal & Systems', 'VLSI Design', 'Microprocessors', 'Antenna & Wave Propagation', 'Embedded Systems'],
  eee: ['Electrical Circuits', 'Electrical Machines', 'Power Systems', 'Control Systems', 'Power Electronics', 'Renewable Energy'],
  mec: ['Engineering Mechanics', 'Thermodynamics', 'Fluid Mechanics', 'CAD/CAM', 'Manufacturing Processes', 'Automobile Engineering'],
  civ: ['Structural Analysis', 'Concrete Technology', 'Geotechnical Engineering', 'Environmental Engineering', 'Surveying', 'Transportation Engineering'],
};

const FACULTY: Record<string, { name: string; designation: string; specialization: string; exp: string }[]> = {
  default: [
    { name: 'Dr. K. Ramakrishna', designation: 'Professor & HOD', specialization: 'Machine Learning & AI', exp: '18 yrs' },
    { name: 'Dr. S. Padmavathi', designation: 'Associate Professor', specialization: 'Data Structures & Algorithms', exp: '14 yrs' },
    { name: 'Mr. V. Suresh Kumar', designation: 'Assistant Professor', specialization: 'Cloud Computing & DevOps', exp: '9 yrs' },
  ],
};

export const DepartmentDetailsScreen: React.FC<any> = ({ route, navigation }) => {
  const { id } = route.params;
  const dept = departments.find(d => d.id === id);
  const [activeTab, setActiveTab] = useState<Tab>('Overview');

  if (!dept) {
    return (
      <View style={s.notFound}>
        <Text style={s.notFoundText}>Department not found</Text>
      </View>
    );
  }

  const primaryColor = DEPT_COLORS[id] ?? theme.colors.primary;
  const courses = COURSES[id] ?? COURSES['cse'];
  const faculty = FACULTY['default'];

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={IS_WEB ? [] : [1]}>

        {/* ── HERO BANNER ── */}
        <View style={s.heroWrap}>
          <Image source={{ uri: dept.image }} style={s.heroImg as any} />
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0.8)']}
            style={s.heroOverlay}
          />
          {/* Back button */}
          <SafeAreaView edges={['top']} style={s.heroSafe}>
            <View style={s.contentWrapper}>
              <TouchableOpacity
                style={s.backBtn}
                onPress={() => navigation.goBack()}
                activeOpacity={0.8}
              >
                <ArrowLeft size={20} color="#fff" />
                <Text style={s.backBtnText}>Back</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>

          {/* Hero content */}
          <View style={s.heroContentWrap}>
            <View style={s.contentWrapper}>
              <View style={[s.shortBadge, { backgroundColor: primaryColor }]}>
                <Text style={s.shortBadgeText}>{dept.shortName}</Text>
              </View>
              <Text style={s.heroTitle}>{dept.name}</Text>
              <Text style={s.heroSub}>B.Tech · 4 Year · JNTUA Affiliated</Text>
            </View>
          </View>
        </View>

        {/* ── QUICK STATS STRIP ── */}
        <View style={s.statsStrip}>
          <View style={[s.contentWrapper, s.statsGrid]}>
            {[
              { icon: Presentation, val: `${dept.facultyCount}+`, lbl: 'Faculty' },
              { icon: Users, val: `${dept.studentsCount}+`, lbl: 'Students' },
              { icon: TrendingUp, val: dept.placementStats.rate, lbl: 'Placed' },
              { icon: Building, val: dept.placementStats.highestPackage, lbl: 'Top Pkg' },
            ].map((st, i) => (
              <View key={i} style={s.statItem}>
                <View style={[s.statIconWrap, { backgroundColor: primaryColor + '15' }]}>
                  <st.icon size={20} color={primaryColor} />
                </View>
                <View>
                  <Text style={s.statVal}>{st.val}</Text>
                  <Text style={s.statLbl}>{st.lbl}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── TAB BAR ── */}
        <View style={[s.tabBar, IS_WEB && s.tabBarWeb]}>
          <View style={s.contentWrapper}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tabScroll}>
              {TABS.map(tab => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[s.tab, activeTab === tab && { ...s.tabActive, borderColor: primaryColor }]}
                  activeOpacity={0.7}
                >
                  <Text style={[s.tabText, activeTab === tab && { color: theme.colors.text, fontWeight: '700' }]}>{tab}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* ── TAB CONTENT ── */}
        <View style={s.contentWrapper}>
          <View style={s.content}>
            {/* Overview */}
            {activeTab === 'Overview' && (
              <View style={s.tabContent}>
                <Text style={s.sectionLabel}>About the Department</Text>
                <Text style={s.overviewText}>{dept.overview}</Text>

                {/* Vision & Mission */}
                <View style={s.vmRow}>
                  <View style={[s.vmCard, { borderTopColor: primaryColor }]}>
                    <View style={s.vmIconRow}>
                      <Target size={20} color={primaryColor} />
                      <Text style={s.vmTitle}>Vision</Text>
                    </View>
                    <Text style={s.vmText}>To be a center of excellence producing globally competent engineers with strong ethical values and a passion for lifelong learning.</Text>
                  </View>
                  <View style={[s.vmCard, { borderTopColor: primaryColor }]}>
                    <View style={s.vmIconRow}>
                      <Zap size={20} color={primaryColor} />
                      <Text style={s.vmTitle}>Mission</Text>
                    </View>
                    <Text style={s.vmText}>To impart quality technical education, foster innovation, and instill professional values to create industry-ready graduates.</Text>
                  </View>
                </View>

                {/* Research Focus */}
                <Text style={s.sectionLabel}>Research Focus Areas</Text>
                <View style={s.researchGrid}>
                  {dept.researchFocus.map((f, i) => (
                    <View key={i} style={s.researchChip}>
                      <ShieldCheck size={14} color={theme.colors.textSecondary} />
                      <Text style={s.researchChipText}>{f}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Courses */}
            {activeTab === 'Courses' && (
              <View style={s.tabContent}>
                <Text style={s.sectionLabel}>Core Curriculum</Text>
                <Text style={s.tabDesc}>Industry-aligned subjects across 8 semesters.</Text>
                <View style={s.gridWrap}>
                  {courses.map((c, i) => (
                    <View key={i} style={s.courseCard}>
                      <View style={[s.courseNumber, { backgroundColor: theme.colors.backgroundNeutral }]}>
                        <Text style={s.courseNumberText}>{String(i + 1).padStart(2, '0')}</Text>
                      </View>
                      <View style={s.courseInfo}>
                        <Text style={s.courseName}>{c}</Text>
                        <Text style={s.courseSem}>Core Requirement</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Faculty */}
            {activeTab === 'Faculty' && (
              <View style={s.tabContent}>
                <Text style={s.sectionLabel}>Faculty Highlights</Text>
                <Text style={s.tabDesc}>{dept.facultyCount}+ experienced educators.</Text>
                <View style={s.gridWrap}>
                  {faculty.map((f, i) => (
                    <View key={i} style={s.facultyCard}>
                      <View style={[s.facultyAvatar, { backgroundColor: primaryColor }]}>
                        <Text style={s.facultyAvatarText}>{f.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</Text>
                      </View>
                      <View style={s.facultyInfo}>
                        <Text style={s.facultyName}>{f.name}</Text>
                        <Text style={s.facultyDesig}>{f.designation}</Text>
                        <View style={s.expRow}>
                          <Clock size={12} color={theme.colors.textMuted} />
                          <Text style={s.expText}>{f.exp} experience</Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Labs */}
            {activeTab === 'Labs' && (
              <View style={s.tabContent}>
                <Text style={s.sectionLabel}>Facilities</Text>
                <Text style={s.tabDesc}>State-of-the-art laboratories for practical learning.</Text>
                <View style={s.gridWrap}>
                  {dept.laboratories.map((lab, i) => (
                    <View key={i} style={s.labCard}>
                      <View style={[s.labIcon, { backgroundColor: primaryColor + '10' }]}>
                        <Building size={20} color={primaryColor} />
                      </View>
                      <View style={s.labInfo}>
                        <Text style={s.labName}>{lab}</Text>
                        <Text style={s.labDesc}>Equipped with modern tools.</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Placements */}
            {activeTab === 'Placements' && (
              <View style={s.tabContent}>
                <Text style={s.sectionLabel}>Placement Insights</Text>

                <View style={s.placementCards}>
                  <View style={s.placementStatCard}>
                    <Text style={[s.placementStatVal, { color: primaryColor }]}>{dept.placementStats.rate}</Text>
                    <Text style={s.placementStatLbl}>Placement Rate</Text>
                  </View>
                  <View style={s.placementStatCard}>
                    <Text style={s.placementStatVal}>{dept.placementStats.highestPackage}</Text>
                    <Text style={s.placementStatLbl}>Highest Package</Text>
                  </View>
                </View>

                <Text style={s.sectionLabel}>Top Recruiters</Text>
                <View style={s.recruitersGrid}>
                  {dept.placementStats.topRecruiters.map((r, i) => (
                    <View key={i} style={s.recruiterTag}>
                      <Building size={16} color={theme.colors.textSecondary} />
                      <Text style={s.recruiterText}>{r}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
          <View style={{ height: 60 }} />
        </View>
      </ScrollView>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundAlt },
  contentWrapper: { width: '100%', maxWidth: theme.layout.maxWidth, alignSelf: 'center' },
  notFound: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  notFoundText: { fontSize: 16, color: theme.colors.textMuted },

  // Hero
  heroWrap: { height: IS_WEB ? 320 : 280, position: 'relative' },
  heroImg: { ...StyleSheet.absoluteFillObject },
  heroOverlay: { ...StyleSheet.absoluteFillObject },
  heroSafe: { position: 'absolute', top: 0, left: 0, right: 0 },
  backBtn: {
    margin: 16, alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.1)',
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    ...(IS_WEB && { cursor: 'pointer', backdropFilter: 'blur(10px)' }),
  },
  backBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  heroContentWrap: { position: 'absolute', bottom: 24, left: 0, right: 0, paddingHorizontal: 20 },
  shortBadge: {
    alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 6, marginBottom: 12,
  },
  shortBadgeText: { color: '#fff', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: '#fff', fontSize: IS_WEB ? 36 : 28, fontWeight: '800', lineHeight: IS_WEB ? 42 : 34, marginBottom: 8 },
  heroSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '500' },

  // Stats
  statsStrip: {
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
    paddingVertical: 16, paddingHorizontal: 20,
    ...theme.shadows.sm,
  },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 12, minWidth: 120 },
  statIconWrap: { width: 40, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  statVal: { fontSize: 18, fontWeight: '800', color: theme.colors.text },
  statLbl: { fontSize: 12, color: theme.colors.textMuted, fontWeight: '500' },

  // Tab bar
  tabBar: {
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1, borderBottomColor: theme.colors.borderLight,
    ...(IS_WEB && { position: 'sticky' as any, top: 0, zIndex: 100 }),
  },
  tabBarWeb: { ...theme.shadows.sm },
  tabScroll: { paddingHorizontal: 20, gap: 24 },
  tab: { paddingVertical: 16, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: theme.colors.text },
  tabText: { fontSize: 14, fontWeight: '500', color: theme.colors.textMuted },

  // Content
  content: { padding: 24 },
  tabContent: { gap: 20 },
  sectionLabel: { fontSize: 18, fontWeight: '700', color: theme.colors.text },
  tabDesc: { fontSize: 14, color: theme.colors.textMuted, marginTop: -12 },
  overviewText: { fontSize: 15, color: theme.colors.textSecondary, lineHeight: 24 },
  gridWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginHorizontal: -8 },

  // VM
  vmRow: { flexDirection: IS_WEB ? 'row' : 'column', gap: 16 },
  vmCard: {
    flex: 1, backgroundColor: theme.colors.white, padding: 20,
    borderRadius: theme.borderRadius.lg, borderTopWidth: 4,
    borderWidth: 1, borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  vmIconRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  vmTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text },
  vmText: { fontSize: 14, color: theme.colors.textSecondary, lineHeight: 22 },

  // Research
  researchGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  researchChip: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: theme.colors.white, paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: theme.borderRadius.full, borderWidth: 1, borderColor: theme.colors.border,
  },
  researchChipText: { fontSize: 13, fontWeight: '600', color: theme.colors.textSecondary },

  // Courses
  courseCard: {
    width: IS_WEB ? '48%' as any : '100%', margin: 8,
    flexDirection: 'row', alignItems: 'center', gap: 16,
    backgroundColor: theme.colors.white, padding: 16,
    borderRadius: theme.borderRadius.lg, borderWidth: 1, borderColor: theme.colors.border,
  },
  courseNumber: { width: 44, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  courseNumberText: { color: theme.colors.textSecondary, fontSize: 14, fontWeight: '700' },
  courseInfo: { flex: 1 },
  courseName: { fontSize: 15, fontWeight: '600', color: theme.colors.text, marginBottom: 4 },
  courseSem: { fontSize: 12, color: theme.colors.textMuted },

  // Faculty
  facultyCard: {
    width: IS_WEB ? '31%' as any : '100%', margin: 8,
    flexDirection: 'row', gap: 16,
    backgroundColor: theme.colors.white, padding: 20,
    borderRadius: theme.borderRadius.lg, borderWidth: 1, borderColor: theme.colors.border,
  },
  facultyAvatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  facultyAvatarText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  facultyInfo: { flex: 1, justifyContent: 'center' },
  facultyName: { fontSize: 15, fontWeight: '700', color: theme.colors.text, marginBottom: 4 },
  facultyDesig: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 },
  expRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  expText: { fontSize: 12, color: theme.colors.textMuted },

  // Labs
  labCard: {
    width: IS_WEB ? '48%' as any : '100%', margin: 8,
    flexDirection: 'row', alignItems: 'center', gap: 16,
    backgroundColor: theme.colors.white, padding: 16,
    borderRadius: theme.borderRadius.lg, borderWidth: 1, borderColor: theme.colors.border,
  },
  labIcon: { width: 48, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  labInfo: { flex: 1 },
  labName: { fontSize: 15, fontWeight: '700', color: theme.colors.text, marginBottom: 4 },
  labDesc: { fontSize: 13, color: theme.colors.textMuted },

  // Placements
  placementCards: { flexDirection: IS_WEB ? 'row' : 'column', gap: 16 },
  placementStatCard: {
    flex: 1, backgroundColor: theme.colors.white, padding: 32,
    borderRadius: theme.borderRadius.lg, borderWidth: 1, borderColor: theme.colors.border,
    alignItems: 'center', gap: 8,
  },
  placementStatVal: { fontSize: 36, fontWeight: '800', color: theme.colors.text },
  placementStatLbl: { fontSize: 14, color: theme.colors.textMuted, fontWeight: '500' },
  recruitersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  recruiterTag: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: theme.colors.white, paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: theme.borderRadius.lg, borderWidth: 1, borderColor: theme.colors.border,
  },
  recruiterText: { fontSize: 14, fontWeight: '600', color: theme.colors.text },
});
