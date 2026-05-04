import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Platform, ImageBackground } from 'react-native';
import { theme } from '../styles/theme';
import { Navbar } from '../components/Navbar';
import { DynamicHeroText } from '../components/DynamicHeroText';
import { FloatingQuickActions } from '../components/FloatingQuickActions';

const isWeb = Platform.OS === 'web';

export const ResearchScreen: React.FC<any> = ({ navigation }) => {
    const scrollY = useRef(new Animated.Value(0)).current;
    const [isScrolled, setIsScrolled] = useState(false);

    const handleScroll = (e: any) => {
        const y = e.nativeEvent.contentOffset.y;
        if (y > 60 && !isScrolled) setIsScrolled(true);
        if (y <= 60 && isScrolled) setIsScrolled(false);
    };

    const researchLabs = [
        {
            title: 'AI & Machine Learning Lab',
            description: 'Focusing on deep learning, computer vision, and cognitive computing. The CSE-AI&ML department drives innovation in intelligent systems and partners with EduSkills Foundation for industry-ready training.',
            image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1632&auto=format&fit=crop',
        },
        {
            title: 'VLSI Design & Embedded Systems',
            description: 'The ECE department\'s flagship lab focuses on VLSI design, FPGA programming, cloud computing, and edge computing. Collaborates with Pantech Solutions.',
            image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=1469&auto=format&fit=crop',
        },
        {
            title: 'Data Science & Analytics',
            description: 'The CSE-AI&DS program\'s research hub for big data analytics, predictive modeling, and data visualization.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1470&auto=format&fit=crop',
        },
        {
            title: 'Innovation & Incubation Center',
            description: 'SRIT\'s start-up incubation center supports entrepreneurship through mentoring, resources, and collaboration with AICSKU Anantapur. Host of SURGETHON.',
            image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1470&auto=format&fit=crop',
        },
    ];

    return (
        <View style={styles.container}>
            <Navbar isScrolled={isScrolled} onNavigate={(s) => navigation?.navigate(s)} activeSection="Research" />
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
                        source={{ uri: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop' }} 
                        style={[styles.heroImage, {
                            transform: [{ translateY: scrollY.interpolate({ inputRange: [0, 600], outputRange: [0, 300] }) }]
                        }]}
                    />
                    <View style={styles.heroOverlay} />
                    <View style={styles.heroContent}>
                        <DynamicHeroText text="Research & Innovation." style={styles.heroHugeText} />
                        <Text style={styles.heroSubText}>
                            Pushing the boundaries of technology through cutting-edge research, industry collaborations, and state-of-the-art laboratories.
                        </Text>
                    </View>
                </View>

                {/* Split Labs Grid */}
                <View style={styles.contentWrap}>
                    <View style={styles.headerRow}>
                        <Text style={styles.sectionBadge}>CENTERS OF EXCELLENCE</Text>
                        <Text style={styles.sectionTitle}>Where Ideas Become Reality</Text>
                    </View>
                    
                    <View style={styles.labsGrid}>
                        {researchLabs.map((lab, index) => (
                            <View key={index} style={styles.labCardWrap}>
                                <ImageBackground source={{ uri: lab.image }} style={styles.labCard}>
                                    <View style={styles.labCardOverlay} />
                                    <View style={styles.labCardContent}>
                                        <Text style={styles.labCardTitle}>{lab.title}</Text>
                                        <Text style={styles.labCardDesc}>{lab.description}</Text>
                                    </View>
                                </ImageBackground>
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
    container: { flex: 1, backgroundColor: '#0A0A0A' }, // Dark theme for research
    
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
        ...(isWeb ? { backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 100%)' } : {})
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
        color: 'rgba(255,255,255,0.7)',
        lineHeight: 30,
        textAlign: 'center',
    },

    // Labs Content
    contentWrap: {
        maxWidth: 1400,
        width: '100%',
        alignSelf: 'center',
        paddingVertical: 140,
        paddingHorizontal: Platform.select({ web: 60, default: 20 }),
    },
    headerRow: { alignItems: 'center', marginBottom: 60 },
    sectionBadge: { color: theme.colors.primary, fontWeight: '900', letterSpacing: 2, marginBottom: 12 },
    sectionTitle: { fontSize: Platform.select({ web: 48, default: 36 }), fontWeight: '800', color: '#FFF', textAlign: 'center' },
    
    labsGrid: {
        flexDirection: isWeb ? 'row' : 'column',
        flexWrap: 'wrap',
        gap: 20,
    },
    labCardWrap: {
        flex: 1,
        minWidth: Platform.select({ web: '48%', default: '100%' }),
        height: 480,
        borderRadius: 24,
        overflow: 'hidden',
    },
    labCard: {
        flex: 1,
        justifyContent: 'flex-end',
        transitionProperty: 'transform',
        transitionDuration: '0.4s',
    } as any,
    labCardOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        ...(isWeb ? { backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)' } : {})
    } as any,
    labCardContent: {
        padding: 40,
        zIndex: 10,
    },
    labCardTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFF',
        marginBottom: 16,
        lineHeight: 40,
    },
    labCardDesc: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 28,
        maxWidth: 500,
    },

    footerBase: { backgroundColor: '#050505', padding: 40, alignItems: 'center' },
    footerCopy: { color: 'rgba(255,255,255,0.3)', fontSize: 14 }
});
