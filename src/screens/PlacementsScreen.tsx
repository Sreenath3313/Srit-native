import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Platform, ImageBackground } from 'react-native';
import { theme } from '../styles/theme';
import { Navbar } from '../components/Navbar';
import { DynamicHeroText } from '../components/DynamicHeroText';
import { InfiniteMarquee } from '../components/InfiniteMarquee';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { FloatingQuickActions } from '../components/FloatingQuickActions';
import { AnimatedBarChart } from '../components/AnimatedBarChart';

const isWeb = Platform.OS === 'web';

export const PlacementsScreen: React.FC<any> = ({ navigation }) => {
    const scrollY = useRef(new Animated.Value(0)).current;
    const [isScrolled, setIsScrolled] = useState(false);

    const handleScroll = (e: any) => {
        const y = e.nativeEvent.contentOffset.y;
        if (y > 60 && !isScrolled) setIsScrolled(true);
        if (y <= 60 && isScrolled) setIsScrolled(false);
    };

    const topRecruiters = ['Infosys', 'TCS', 'Wipro', 'Cognizant', 'Mobileum', 'EduSkills Foundation', 'AWS', 'PaloAlto Networks', 'EC Council', 'Tech Mahindra', 'Capgemini', 'ExcelRC'];

    return (
        <View style={styles.container}>
            <Navbar isScrolled={isScrolled} onNavigate={(s) => navigation?.navigate(s)} activeSection="Placements" />
            <FloatingQuickActions />

            <Animated.ScrollView
                showsVerticalScrollIndicator={false}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: false, listener: handleScroll }
                )}
                scrollEventThrottle={16}
            >
                {/* Cinematic Header */}
                <View style={styles.heroSection}>
                    <Animated.Image 
                        source={{ uri: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop' }} 
                        style={[styles.heroImage, {
                            transform: [{ translateY: scrollY.interpolate({ inputRange: [0, 600], outputRange: [0, 300] }) }]
                        }]}
                    />
                    <View style={styles.heroOverlay} />
                    <View style={styles.heroContent}>
                        <DynamicHeroText text="Your Launchpad to Global Tech Careers." style={styles.heroHugeText} />
                        <Text style={styles.heroSubText}>
                            Empowering students with industry-ready skills and robust placement support for a successful career.
                        </Text>
                    </View>
                </View>

                {/* Animated Stat Cards Grid */}
                <View style={styles.statsWrap}>
                    {[
                        { label: 'Highest Package', val: 7, suffix: ' LPA', bg: theme.colors.primary, color: '#FFF' },
                        { label: 'Companies Visited', val: 50, suffix: '+', bg: '#FFF', color: theme.colors.text },
                        { label: 'Total Offers', val: 500, suffix: '+', bg: '#FFF', color: theme.colors.text },
                        { label: 'Placement Rate', val: 85, suffix: '%', bg: '#111', color: '#FFF' },
                    ].map((s, i) => (
                        <View key={i} style={[styles.statBlock, { backgroundColor: s.bg }]}>
                            <Text style={[styles.statLabel, { color: s.color === '#FFF' ? 'rgba(255,255,255,0.7)' : theme.colors.textMuted }]}>{s.label}</Text>
                            <AnimatedCounter target={s.val} duration={2500} format={v => `${v}${s.suffix}`} style={[styles.statValue, { color: s.color }]} />
                        </View>
                    ))}
                </View>

                {/* Infinite Marquee of Logos */}
                <View style={styles.marqueeSection}>
                    <Text style={styles.marqueeHeader}>OUR VISIONARY RECRUITERS</Text>
                    <InfiniteMarquee speed={25000}>
                        {topRecruiters.slice(0, 6).map((r, i) => (
                            <View key={i} style={styles.marqueeLogo}><Text style={styles.marqueeLogoText}>{r}</Text></View>
                        ))}
                    </InfiniteMarquee>
                    <View style={{ height: 20 }} />
                    <InfiniteMarquee speed={30000}>
                        {topRecruiters.slice(6, 12).map((r, i) => (
                            <View key={i} style={styles.marqueeLogoAlt}><Text style={styles.marqueeLogoText}>{r}</Text></View>
                        ))}
                    </InfiniteMarquee>
                </View>

                {/* Data Visualization */}
                <View style={styles.chartSection}>
                    <View style={styles.chartContent}>
                        <View style={styles.chartHeader}>
                            <Text style={styles.sectionBadge}>CONSISTENT GROWTH</Text>
                            <Text style={styles.sectionTitle}>A Legacy of Excellence</Text>
                            <Text style={styles.sectionDesc}>
                                Year over year, our students consistently secure high-value packages across top-tier multinational corporations, reflecting our robust academic standards and dedicated placement support.
                            </Text>
                        </View>
                        <View style={styles.chartWrap}>
                            <AnimatedBarChart 
                                title="Highest Packages (Last 5 Years)"
                                valueSuffix="L"
                                data={[
                                    { label: '2022', value: 4.5, color: '#FFD29D' },
                                    { label: '2023', value: 5.2, color: '#FFD29D' },
                                    { label: '2024', value: 6.0, color: '#FFB563' },
                                    { label: '2025', value: 6.5, color: theme.colors.primary },
                                    { label: '2026', value: 7.0, color: theme.colors.primary },
                                ]}
                            />
                        </View>
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footerBase}>
                    <Text style={styles.footerCopy}>© 2026 Srinivasa Ramanujan Institute of Technology.</Text>
                </View>

            </Animated.ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FAFAFA' },
    
    // Hero 
    heroSection: {
        width: '100%',
        height: isWeb ? 600 : 500,
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    heroImage: { ...StyleSheet.absoluteFillObject },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.6)',
        ...(isWeb ? { backgroundImage: 'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(248,94,0,0.4) 100%)' } : {})
    } as any,
    heroContent: {
        paddingHorizontal: Platform.select({ web: 60, default: 20 }),
        maxWidth: 1000,
        width: '100%',
        alignItems: 'center',
        textAlign: 'center',
        paddingTop: 80,
    },
    heroHugeText: {
        fontSize: isWeb ? 64 : 40,
        fontWeight: '900',
        color: '#FFF',
        lineHeight: isWeb ? 72 : 48,
        marginBottom: 20,
        textAlign: 'center',
    },
    heroSubText: {
        fontSize: Platform.select({ web: 20, default: 16 }),
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 30,
        textAlign: 'center',
    },

    // Stats Grid
    statsWrap: {
        flexDirection: isWeb ? 'row' : 'column',
        flexWrap: 'wrap',
        maxWidth: 1400,
        width: '100%',
        alignSelf: 'center',
        marginTop: -60, // Sits overlapping the hero slightly
        paddingHorizontal: Platform.select({ web: 40, default: 20 }),
        gap: 20,
        zIndex: 10,
    },
    statBlock: {
        flex: 1,
        minWidth: isWeb ? 250 : '100%',
        paddingVertical: 50,
        paddingHorizontal: 30,
        borderRadius: 24,
        ...theme.shadows.xl,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        justifyContent: 'center',
        minHeight: 200,
    },
    statLabel: { fontSize: 13, fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 },
    statValue: { fontSize: 56, fontWeight: '900', lineHeight: 64 },

    // Marquee
    marqueeSection: {
        paddingVertical: 120,
        backgroundColor: '#FAFAFA',
        overflow: 'hidden',
    },
    marqueeHeader: { color: theme.colors.textMuted, textAlign: 'center', fontWeight: '900', letterSpacing: 4, marginBottom: 50, fontSize: 18 },
    marqueeLogo: { backgroundColor: '#FFF', paddingHorizontal: 40, paddingVertical: 20, borderRadius: 100, ...theme.shadows.sm, borderWidth: 1, borderColor: '#EEE' },
    marqueeLogoAlt: { backgroundColor: theme.colors.backgroundNeutral, paddingHorizontal: 40, paddingVertical: 20, borderRadius: 100, borderWidth: 1, borderColor: '#EEE' },
    marqueeLogoText: { color: theme.colors.text, fontSize: 20, fontWeight: '800' },

    // Chart Section
    chartSection: {
        paddingVertical: 120,
        backgroundColor: '#FFF',
    },
    chartContent: {
        maxWidth: 1400,
        width: '100%',
        alignSelf: 'center',
        paddingHorizontal: Platform.select({ web: 60, default: 20 }),
        flexDirection: isWeb ? 'row' : 'column',
        alignItems: 'center',
        gap: 60,
    },
    chartHeader: { flex: 1 },
    sectionBadge: { color: theme.colors.primary, fontWeight: '900', letterSpacing: 2, marginBottom: 16 },
    sectionTitle: { fontSize: Platform.select({ web: 56, default: 40 }), fontWeight: '900', color: theme.colors.text, marginBottom: 24, lineHeight: Platform.select({ web: 64, default: 48 }) },
    sectionDesc: { fontSize: 18, color: theme.colors.textMuted, lineHeight: 30 },
    chartWrap: { flex: 1.5, width: '100%' },

    footerBase: { backgroundColor: '#111', padding: 40, alignItems: 'center' },
    footerCopy: { color: 'rgba(255,255,255,0.4)', fontSize: 14 }
});
