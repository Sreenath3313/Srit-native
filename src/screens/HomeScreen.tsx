import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Animated,
  TouchableOpacity, Image, Dimensions, Pressable, Platform, ImageBackground, Easing
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ChevronRight, ArrowRight, ShieldCheck, 
  MapPin, Building, Sparkles, BookOpen
} from 'lucide-react-native';

import { theme } from '../styles/theme';
import { MobileHeader } from '../components/MobileHeader';
import { Navbar } from '../components/Navbar';
import { departments } from '../data/departments';
import { events } from '../data/events';
import { facultyMembers } from '../data/faculty';
import { leadershipMembers } from '../data/leadership';
import { Quote } from 'lucide-react-native';

const { width: SW } = Dimensions.get('window');
const IS_WEB = Platform.OS === 'web';

const HERO_IMG = 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2000';
const LAB_IMG = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000';
const CAMPUS_IMG = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000';

const ScaleCard: React.FC<{ onPress?: () => void; children: React.ReactNode; style?: any }> = ({ onPress, children, style }) => {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <View style={style}>
      <Animated.View style={[{ transform: [{ scale }] }] as any}>
        <Pressable
          onPress={onPress}
          onPressIn={() => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start()}
          onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
        >
          {children}
        </Pressable>
      </Animated.View>
    </View>
  );
};

// Infinite Scrolling Marquee
const Marquee: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.loop(
      Animated.timing(scrollX, {
        toValue: -1000,
        duration: 25000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  return (
    <View style={s.marqueeContainer}>
      <Animated.View style={[s.marqueeInner, { transform: [{ translateX: scrollX }] }] as any}>
        {children}
        {children}
        {children}
      </Animated.View>
    </View>
  );
};

export const HomeScreen: React.FC<any> = ({ navigation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideUpAnim, { toValue: 0, duration: 1000, easing: Easing.out(Easing.cubic), useNativeDriver: true })
    ]).start();
  }, []);

  const goToDepartments = () => navigation.navigate('Departments');
  const goToDept = (id: string) => navigation.navigate('Departments', { screen: 'DepartmentDetails', params: { id } });

  return (
    <View style={s.container}>
      {Platform.OS === 'web' ? (
        <Navbar isScrolled={isScrolled} onNavigate={(s) => navigation.navigate(s)} activeSection="Home" />
      ) : (
        <MobileHeader navigation={navigation} />
      )}

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        style={s.scroll}
        onScroll={(e) => setIsScrolled(e.nativeEvent.contentOffset.y > 50)}
        scrollEventThrottle={16}
      >
        
        {/* ── 1. ULTRA-PREMIUM CENTERED HERO ── */}
        <View style={s.heroSection}>
          {/* Abstract Glow Background */}
          <View style={s.heroGlowLeft} />
          <View style={s.heroGlowRight} />
          <View style={s.gridPattern} />

          <View style={s.contentWrapper}>
            <Animated.View style={[s.heroContent, { opacity: fadeAnim, transform: [{ translateY: slideUpAnim }] }] as any}>
              
              <TouchableOpacity activeOpacity={0.8} style={s.heroPill}>
                <Sparkles size={14} color={theme.colors.primary} />
                <Text style={s.heroPillText}>SRIT achieves NAAC A+ Accreditation</Text>
                <ChevronRight size={14} color="#a1a1aa" />
              </TouchableOpacity>

              <Text style={s.heroTitle}>
                Engineering the{'\n'}
                <Text style={s.textGradient}>Next Generation.</Text>
              </Text>
              
              <Text style={s.heroSubtitle}>
                Empowering innovators with world-class infrastructure, industry-aligned academics, and a relentless pursuit of excellence since 2007.
              </Text>

              <View style={s.heroActions}>
                <TouchableOpacity style={s.btnPrimary} onPress={goToDepartments} activeOpacity={0.8}>
                  <Text style={s.btnPrimaryText}>Explore Academics</Text>
                  <ArrowRight size={16} color="#000" />
                </TouchableOpacity>
                <TouchableOpacity style={s.btnSecondary} onPress={() => navigation.navigate('Events')} activeOpacity={0.8}>
                  <Text style={s.btnSecondaryText}>Campus Life</Text>
                </TouchableOpacity>
              </View>

            </Animated.View>
          </View>
        </View>

        {/* ── 2. TRUSTED BY / STATS STRIP ── */}
        <View style={s.trustedSection}>
          <Text style={s.trustedTitle}>OUR GRADUATES SHAPE THE FUTURE AT</Text>
          <View style={s.marqueeOuter}>
            <Marquee>
              {['TCS', 'Infosys', 'Wipro', 'Cognizant', 'Accenture', 'IBM', 'Amazon', 'Tech Mahindra', 'Capgemini', 'HCL'].map((r, i) => (
                <View key={i} style={s.marqueeItem}>
                  <Text style={s.marqueeText}>{r}</Text>
                </View>
              ))}
            </Marquee>
          </View>
        </View>

        {/* ── 3. CINEMATIC FEATURE BLOCKS ── */}
        <View style={s.contentWrapper}>
          <View style={s.featuresSection}>

            {/* Feature 1: Placements */}
            <View style={[s.featureBlock, s.blockDark]}>
              <View style={s.featureContentCenter}>
                <Text style={s.massiveStat}>95%</Text>
                <Text style={s.featureTitle}>Placement Record</Text>
                <Text style={s.featureDesc}>
                  Our dedicated placement cell ensures top-tier opportunities in Fortune 500 companies. We bridge the gap between academia and industry.
                </Text>
              </View>
              <LinearGradient colors={['rgba(249,115,22,0.1)', 'transparent']} style={StyleSheet.absoluteFillObject as any} />
            </View>

            {/* Feature 2: Infrastructure (Image Block) */}
            <View style={[s.featureBlock, s.blockImage]}>
              <Image source={{ uri: LAB_IMG }} style={s.blockImgBg} />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.9)']} style={StyleSheet.absoluteFillObject as any} />
              <View style={s.blockImageContent}>
                <View style={s.iconBadge}><ShieldCheck size={20} color="#fff" /></View>
                <Text style={s.featureTitleWhite}>State of the Art Labs</Text>
                <Text style={s.featureDescWhite}>
                  Experience hands-on learning with our advanced research centers, AI labs, and modern engineering workshops.
                </Text>
              </View>
            </View>

          </View>
        </View>

        {/* ── NEW: COLLEGE ARCHITECTURE ── */}
        <View style={s.contentWrapper}>
          <View style={s.architectureSection}>
            <View style={s.architectureImageWrapper}>
              <Image source={{ uri: CAMPUS_IMG }} style={s.architectureImg} />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.95)']} style={StyleSheet.absoluteFillObject as any} />
              
              <View style={s.architectureContent}>
                <View style={s.iconBadge}><Building size={20} color="#fff" /></View>
                <Text style={s.architectureTitle}>World-Class Campus</Text>
                <Text style={s.architectureDesc}>
                  Spread across lush green acres, our campus is a blend of modern architecture and ecological sustainability. 
                  A perfect environment designed to inspire creativity and focused learning.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* ── NEW: LEADERSHIP (MAIN HEADS) ── */}
        <View style={s.leadershipSection}>
          <View style={s.contentWrapper}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitleWhite}>Our Visionaries</Text>
            </View>
            <View style={s.leadershipGrid}>
              {leadershipMembers.map(leader => (
                <View key={leader.id} style={s.leaderCard}>
                  <Image source={{ uri: leader.image }} style={s.leaderImg} />
                  <View style={s.leaderInfo}>
                    <Text style={s.leaderName}>{leader.name}</Text>
                    <Text style={s.leaderTitle}>{leader.title}</Text>
                    <View style={s.quoteMark}><Quote size={14} color={theme.colors.primary} /></View>
                    <Text style={s.leaderMessage}>"{leader.message}"</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* ── 4. ACADEMICS CAROUSEL (Glassmorphism) ── */}
        <View style={s.academicsSection}>
          <View style={s.contentWrapper}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitleWhite}>Explore Programs</Text>
              <TouchableOpacity style={s.linkBtn} onPress={goToDepartments} activeOpacity={0.8}>
                <Text style={s.linkText}>View All</Text>
                <ArrowRight size={16} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.deptScrollContent}>
            {departments.map(dept => (
              <ScaleCard key={dept.id} onPress={() => goToDept(dept.id)}>
                <View style={s.deptGlassCard}>
                  <Image source={{ uri: dept.image }} style={s.deptCardImg} />
                  <View style={s.deptCardBody}>
                    <Text style={s.deptCardTitle}>{dept.name}</Text>
                    <Text style={s.deptCardDesc} numberOfLines={2}>{dept.overview}</Text>
                  </View>
                </View>
              </ScaleCard>
            ))}
          </ScrollView>
        </View>

        {/* ── NEW: TOP FACULTY ── */}
        <View style={s.facultySection}>
          <View style={s.contentWrapper}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitleWhite}>Renowned Faculty</Text>
              <TouchableOpacity style={s.linkBtn} onPress={() => navigation.navigate('Faculty')} activeOpacity={0.8}>
                <Text style={s.linkText}>View All</Text>
                <ArrowRight size={16} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.deptScrollContent}>
            {facultyMembers.slice(0, 5).map(faculty => (
              <ScaleCard key={faculty.id} onPress={() => navigation.navigate('Faculty')}>
                <View style={s.facultyGlassCard}>
                  <Image source={{ uri: faculty.image }} style={s.facultyCardImg} />
                  <View style={s.facultyCardBody}>
                    <Text style={s.facultyCardName}>{faculty.name}</Text>
                    <Text style={s.facultyCardDesig}>{faculty.designation}</Text>
                    <Text style={s.facultyCardResearch} numberOfLines={2}>{faculty.researchFocus}</Text>
                  </View>
                </View>
              </ScaleCard>
            ))}
          </ScrollView>
        </View>

        {/* ── 5. CAMPUS LIFE / EVENTS ── */}
        <View style={s.contentWrapper}>
          <View style={s.eventsSection}>
            <Text style={s.sectionTitleWhite}>Campus Life</Text>
            <View style={s.eventsGrid}>
              {events.slice(0, 3).map((ev) => (
                <View key={ev.id} style={s.eventRow}>
                  <View style={s.eventDateCol}>
                    <Text style={s.eventDateMonth}>{ev.date.split(' ')[0]}</Text>
                    <Text style={s.eventDateDay}>{ev.date.split(' ')[1].replace(',', '')}</Text>
                  </View>
                  <View style={s.eventInfoCol}>
                    <Text style={s.eventTitle}>{ev.title}</Text>
                    <View style={s.eventMetaRow}>
                      <MapPin size={12} color="#a1a1aa" />
                      <Text style={s.eventMetaText}>{ev.location}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={s.eventArrowBtn}>
                    <ArrowRight size={18} color="#fff" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* ── FOOTER (Cinematic Dark) ── */}
        <View style={s.footer}>
          <View style={s.contentWrapper}>
            <View style={s.footerContent}>
              <View style={s.footerBrandRow}>
                <View style={s.footerLogoBadge}><Text style={s.footerLogoBadgeText}>S</Text></View>
                <Text style={s.footerBrandTitle}>SRIT</Text>
              </View>
              <Text style={s.footerDesc}>
                Empowering students with industry-ready skills and a passion for engineering since 2007.
              </Text>
              
              <View style={s.footerDivider} />
              
              <View style={s.footerBottomRow}>
                <Text style={s.footerCopy}>© 2026 Srinivasa Ramanujan Institute of Technology.</Text>
                <View style={s.footerLinks}>
                  <Text style={s.footerLinkItem}>Privacy Policy</Text>
                  <Text style={s.footerLinkItem}>Terms of Service</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' }, // Pure black background
  scroll: { flex: 1 },
  contentWrapper: {
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: theme.spacing.md,
    zIndex: 10,
  },
  textGradient: { color: theme.colors.primary }, // In a real app we'd use react-native-masked-text, simulating with solid for now.

  // HERO SECTION
  heroSection: {
    position: 'relative',
    minHeight: IS_WEB ? 700 : 550,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  heroGlowLeft: {
    position: 'absolute', top: -100, left: -200, width: 600, height: 600,
    borderRadius: 300, backgroundColor: theme.colors.primary, opacity: 0.15,
    ...(IS_WEB && { filter: 'blur(120px)' as any }),
  },
  heroGlowRight: {
    position: 'absolute', bottom: -100, right: -200, width: 600, height: 600,
    borderRadius: 300, backgroundColor: '#4f46e5', opacity: 0.1, // Indigo secondary glow
    ...(IS_WEB && { filter: 'blur(120px)' as any }),
  },
  gridPattern: {
    ...StyleSheet.absoluteFillObject as any,
    opacity: 0.05,
    // A simple grid illusion via border
    borderWidth: 1, borderColor: '#fff',
  },
  heroContent: { alignItems: 'center', textAlign: 'center', maxWidth: 900, alignSelf: 'center' },
  heroPill: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 32,
    ...(IS_WEB && { backdropFilter: 'blur(12px)' as any }),
  },
  heroPillText: { fontFamily: theme.typography.fonts.medium, color: '#e4e4e7', fontSize: 13 },
  
  heroTitle: {
    fontFamily: theme.typography.fonts.black,
    fontSize: IS_WEB ? 80 : 52,
    color: '#ffffff',
    lineHeight: IS_WEB ? 88 : 56,
    letterSpacing: IS_WEB ? -3 : -2,
    textAlign: 'center',
    marginBottom: 24,
  },
  heroSubtitle: {
    fontFamily: theme.typography.fonts.regular,
    fontSize: IS_WEB ? 20 : 16,
    color: '#a1a1aa', // Zinc 400
    lineHeight: 32,
    textAlign: 'center',
    maxWidth: 650,
    marginBottom: 48,
  },
  heroActions: { flexDirection: 'row', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'center' },
  btnPrimary: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#ffffff',
    paddingHorizontal: 32, paddingVertical: 16,
    borderRadius: theme.borderRadius.full,
  },
  btnPrimaryText: { fontFamily: theme.typography.fonts.bold, color: '#000', fontSize: 16 },
  btnSecondary: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 32, paddingVertical: 16,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  btnSecondaryText: { fontFamily: theme.typography.fonts.bold, color: '#ffffff', fontSize: 16 },

  // TRUSTED BY
  trustedSection: { paddingVertical: 40, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  trustedTitle: { fontFamily: theme.typography.fonts.bold, fontSize: 11, color: '#71717a', textAlign: 'center', letterSpacing: 2, marginBottom: 24 },
  marqueeOuter: { width: '100%', overflow: 'hidden' },
  marqueeContainer: { flexDirection: 'row', width: 2500 },
  marqueeInner: { flexDirection: 'row', alignItems: 'center', gap: 60 },
  marqueeItem: { alignItems: 'center', justifyContent: 'center' },
  marqueeText: { fontFamily: theme.typography.fonts.black, fontSize: 24, color: '#3f3f46' }, // Dark zinc

  // CINEMATIC FEATURES
  featuresSection: { paddingVertical: 80, gap: 24, flexDirection: IS_WEB ? 'row' : 'column' },
  featureBlock: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
    overflow: 'hidden',
    position: 'relative',
    minHeight: 400,
  },
  blockDark: { backgroundColor: '#09090b', justifyContent: 'center', alignItems: 'center' },
  blockImage: { backgroundColor: '#09090b', justifyContent: 'flex-end' },
  blockImgBg: { ...StyleSheet.absoluteFillObject as any, width: '100%', height: '100%' },
  
  featureContentCenter: { padding: 40, alignItems: 'center', textAlign: 'center', zIndex: 10 },
  massiveStat: { fontFamily: theme.typography.fonts.black, fontSize: 80, color: theme.colors.primary, lineHeight: 80, letterSpacing: -2, marginBottom: 16 },
  featureTitle: { fontFamily: theme.typography.fonts.extrabold, fontSize: 24, color: '#fff', marginBottom: 16 },
  featureDesc: { fontFamily: theme.typography.fonts.regular, fontSize: 16, color: '#a1a1aa', textAlign: 'center', lineHeight: 26 },

  blockImageContent: { padding: 40, zIndex: 10 },
  iconBadge: { width: 48, height: 48, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: 24, ...(IS_WEB && { backdropFilter: 'blur(8px)' as any }) },
  featureTitleWhite: { fontFamily: theme.typography.fonts.extrabold, fontSize: 28, color: '#fff', marginBottom: 12 },
  featureDescWhite: { fontFamily: theme.typography.fonts.regular, fontSize: 16, color: '#d4d4d8', lineHeight: 26 },

  // ACADEMICS
  academicsSection: { paddingVertical: 80, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 },
  sectionTitleWhite: { fontFamily: theme.typography.fonts.black, fontSize: IS_WEB ? 48 : 36, color: '#fff', letterSpacing: -1 },
  linkBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  linkText: { fontFamily: theme.typography.fonts.bold, color: theme.colors.primary, fontSize: 15 },
  
  deptScrollContent: { gap: 20, paddingHorizontal: theme.spacing.md, paddingBottom: 20 },
  deptGlassCard: {
    width: 340, backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 24, overflow: 'hidden',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  deptCardImg: { width: '100%', height: 200, opacity: 0.8 },
  deptCardBody: { padding: 24 },
  deptCardTitle: { fontFamily: theme.typography.fonts.extrabold, fontSize: 20, color: '#fff', marginBottom: 8 },
  deptCardDesc: { fontFamily: theme.typography.fonts.regular, fontSize: 15, color: '#a1a1aa', lineHeight: 24 },

  // EVENTS
  eventsSection: { paddingVertical: 80, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  eventsGrid: { marginTop: 40, gap: 16 },
  eventRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
    padding: 24, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  eventDateCol: { width: 80, alignItems: 'center', borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.1)', paddingRight: 24, marginRight: 24 },
  eventDateMonth: { fontFamily: theme.typography.fonts.bold, fontSize: 14, color: theme.colors.primary, textTransform: 'uppercase' },
  eventDateDay: { fontFamily: theme.typography.fonts.black, fontSize: 32, color: '#fff' },
  eventInfoCol: { flex: 1 },
  eventTitle: { fontFamily: theme.typography.fonts.bold, fontSize: 18, color: '#fff', marginBottom: 8 },
  eventMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  eventMetaText: { fontFamily: theme.typography.fonts.medium, fontSize: 13, color: '#a1a1aa' },
  eventArrowBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center' },

  // FOOTER
  footer: { backgroundColor: '#000', paddingTop: 80, paddingBottom: 40, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  footerContent: { paddingHorizontal: IS_WEB ? 0 : theme.spacing.md },
  footerBrandRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  footerLogoBadge: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  footerLogoBadgeText: { fontFamily: theme.typography.fonts.black, color: '#000', fontSize: 20 },
  footerBrandTitle: { fontFamily: theme.typography.fonts.black, color: '#fff', fontSize: 24, letterSpacing: -0.5 },
  footerDesc: { fontFamily: theme.typography.fonts.regular, color: '#a1a1aa', fontSize: 16, lineHeight: 26, maxWidth: 400, marginBottom: 40 },
  footerDivider: { height: 1, width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', marginBottom: 24 },
  footerBottomRow: { flexDirection: IS_WEB ? 'row' : 'column', justifyContent: 'space-between', alignItems: IS_WEB ? 'center' : 'flex-start', gap: 16 },
  footerCopy: { fontFamily: theme.typography.fonts.regular, color: '#71717a', fontSize: 14 },
  footerLinks: { flexDirection: 'row', gap: 24 },
  footerLinkItem: { fontFamily: theme.typography.fonts.medium, color: '#a1a1aa', fontSize: 14 },

  // NEW: ARCHITECTURE
  architectureSection: { paddingBottom: 80 },
  architectureImageWrapper: {
    width: '100%',
    height: 500,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  architectureImg: { ...StyleSheet.absoluteFillObject as any, width: '100%', height: '100%' },
  architectureContent: { padding: 40, zIndex: 10, maxWidth: 600 },
  architectureTitle: { fontFamily: theme.typography.fonts.extrabold, fontSize: 32, color: '#fff', marginBottom: 16 },
  architectureDesc: { fontFamily: theme.typography.fonts.regular, fontSize: 16, color: '#d4d4d8', lineHeight: 28 },

  // NEW: LEADERSHIP
  leadershipSection: { paddingVertical: 80, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', backgroundColor: '#09090b' },
  leadershipGrid: { flexDirection: IS_WEB ? 'row' : 'column', gap: 24, flexWrap: 'wrap' },
  leaderCard: {
    flex: 1,
    minWidth: 300,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: 24,
    padding: 32,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    textAlign: 'center',
  },
  leaderImg: { width: 120, height: 120, borderRadius: 60, marginBottom: 24, borderWidth: 4, borderColor: 'rgba(249,115,22,0.2)' },
  leaderInfo: { alignItems: 'center' },
  leaderName: { fontFamily: theme.typography.fonts.extrabold, fontSize: 20, color: '#fff', marginBottom: 4 },
  leaderTitle: { fontFamily: theme.typography.fonts.medium, fontSize: 14, color: theme.colors.primary, marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 },
  quoteMark: { marginBottom: 8, opacity: 0.5 },
  leaderMessage: { fontFamily: theme.typography.fonts.regular, fontSize: 15, color: '#a1a1aa', textAlign: 'center', lineHeight: 24, fontStyle: 'italic' },

  // NEW: FACULTY
  facultySection: { paddingVertical: 80, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  facultyGlassCard: {
    width: 280,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 24, overflow: 'hidden',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
    padding: 24,
    alignItems: 'center',
  },
  facultyCardImg: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
  facultyCardBody: { alignItems: 'center', width: '100%' },
  facultyCardName: { fontFamily: theme.typography.fonts.bold, fontSize: 18, color: '#fff', marginBottom: 4, textAlign: 'center' },
  facultyCardDesig: { fontFamily: theme.typography.fonts.medium, fontSize: 13, color: theme.colors.primary, marginBottom: 12, textAlign: 'center' },
  facultyCardResearch: { fontFamily: theme.typography.fonts.regular, fontSize: 14, color: '#a1a1aa', textAlign: 'center', lineHeight: 20 },
} as any);
