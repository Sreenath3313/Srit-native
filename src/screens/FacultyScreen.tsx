import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Platform } from 'react-native';
import { theme } from '../styles/theme';
import { Navbar } from '../components/Navbar';
import { DynamicHeroText } from '../components/DynamicHeroText';
import { FloatingQuickActions } from '../components/FloatingQuickActions';
import { facultyMembers } from '../data/faculty';
import { FacultyCard } from '../components/FacultyCard';
import { TiltCard } from '../components/TiltCard';

const isWeb = Platform.OS === 'web';

export const FacultyScreen: React.FC<any> = ({ navigation }) => {
    const scrollY = useRef(new Animated.Value(0)).current;
    const [isScrolled, setIsScrolled] = useState(false);

    const handleScroll = (e: any) => {
        const y = e.nativeEvent.contentOffset.y;
        if (y > 60 && !isScrolled) setIsScrolled(true);
        if (y <= 60 && isScrolled) setIsScrolled(false);
    };

    return (
        <View style={styles.container}>
            <Navbar isScrolled={isScrolled} onNavigate={(s) => navigation?.navigate(s)} />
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
                        source={{ uri: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop' }} 
                        style={[styles.heroImage, {
                            transform: [{ translateY: scrollY.interpolate({ inputRange: [0, 600], outputRange: [0, 300] }) }]
                        }]}
                    />
                    <View style={styles.heroOverlay} />
                    <View style={styles.heroContent}>
                        <DynamicHeroText text="Mentors. Leaders. Innovators." style={styles.heroHugeText} />
                        <Text style={styles.heroSubText}>
                            Learn from world-class educators, active researchers, and industry veterans dedicated to your success.
                        </Text>
                    </View>
                </View>

                {/* Faculty Grid */}
                <View style={styles.contentWrap}>
                    <View style={styles.headerRow}>
                        <Text style={styles.sectionBadge}>OUR EXPERTS</Text>
                        <Text style={styles.sectionTitle}>Meet The Core Faculty</Text>
                    </View>
                    
                    <View style={styles.facultyGrid}>
                        {facultyMembers.map((faculty) => (
                            <View key={faculty.id} style={styles.cardWrap}>
                                <TiltCard depth={10}>
                                    <FacultyCard faculty={faculty} />
                                </TiltCard>
                            </View>
                        ))}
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
        backgroundColor: 'rgba(0,0,0,0.4)',
        ...(isWeb ? { backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 100%)' } : {})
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
        fontSize: Platform.select({ web: 64, default: 40 }),
        fontWeight: '900',
        color: '#FFF',
        lineHeight: Platform.select({ web: 72, default: 48 }),
        marginBottom: 20,
        textAlign: 'center',
    },
    heroSubText: {
        fontSize: Platform.select({ web: 20, default: 16 }),
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 30,
        textAlign: 'center',
    },

    // Content
    contentWrap: {
        maxWidth: 1400,
        width: '100%',
        alignSelf: 'center',
        paddingVertical: 140,
        paddingHorizontal: Platform.select({ web: 60, default: 20 }),
    },
    headerRow: { alignItems: 'center', marginBottom: 60 },
    sectionBadge: { color: theme.colors.primary, fontWeight: '900', letterSpacing: 2, marginBottom: 12 },
    sectionTitle: { fontSize: Platform.select({ web: 48, default: 36 }), fontWeight: '800', color: theme.colors.text, textAlign: 'center' },
    
    facultyGrid: {
        flexDirection: isWeb ? 'row' : 'column',
        flexWrap: 'wrap',
        gap: 30,
        justifyContent: 'center',
    },
    cardWrap: {
        width: isWeb ? '30%' : '100%',
        minWidth: 320,
        maxWidth: 400,
    },

    footerBase: { backgroundColor: '#111', padding: 40, alignItems: 'center' },
    footerCopy: { color: 'rgba(255,255,255,0.4)', fontSize: 14 }
});
