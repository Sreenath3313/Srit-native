import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Platform, Pressable, Animated, TouchableOpacity, Image } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { theme } from '../styles/theme';

interface Props {
    isScrolled: boolean;
    activeSection?: string;
    onNavClick?: (section: string) => void;
    onNavigate?: (screen: string) => void;
}

const topNavLinks = ['STUDENTS', 'STAFF', 'ALUMNI', 'BLOGS', 'NEWS', 'EVENTS', 'MEDIA', 'CAREERS', 'CONTACT US', 'LOGIN'];

const navItems = [
    { label: 'About Us', section: 'About', screen: 'About' },
    { label: 'Academics', section: 'Departments', screen: 'Academics', hasMegaMenu: true },
    { label: 'Admissions', section: 'Admissions', screen: 'Admissions' },
    { label: 'Research', section: 'Research', screen: 'Research' },
    { label: 'Placements', section: 'Placements', screen: 'Placements' },
    { label: 'Campus Life', section: 'Campus Life', screen: 'Events', hasMegaMenu: true },
];

const academicsMegaMenu = {
    title: 'Transform Your Potential',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop',
    links: ['Computer Science & Engineering', 'Electronics & Communication', 'Electrical & Electronics', 'Mechanical Engineering', 'Civil Engineering', 'AI & Data Science']
};

const campusMegaMenu = {
    title: 'Experience The Vibrant Energy',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
    links: ['SURGETHON Innovation Fest', 'Cultural Fests & Clubs', 'Sports & Tournaments', 'Hostel Life', 'Library & Resources', 'Student Communities']
};

export const Navbar: React.FC<Props> = ({ isScrolled, activeSection = '', onNavClick, onNavigate }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
    const menuAnim = useRef(new Animated.Value(0)).current;
    const megaMenuAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.spring(menuAnim, {
            toValue: menuOpen ? 1 : 0,
            friction: 8,
            tension: 60,
            useNativeDriver: false,
        }).start();
    }, [menuOpen]);

    useEffect(() => {
        Animated.timing(megaMenuAnim, {
            toValue: activeMegaMenu ? 1 : 0,
            duration: 200,
            useNativeDriver: false, // Need false for height interpolation in RNW, wait actually opacity only is fine for true
        }).start();
    }, [activeMegaMenu]);


    const handleNavItemPress = (item: typeof navItems[0]) => {
        setMenuOpen(false);
        setActiveMegaMenu(null);
        if (item.screen && onNavigate) { onNavigate(item.screen); return; }
        if (onNavClick) onNavClick(item.section);
    };

    return (
        <View style={[styles.wrapper, isScrolled && styles.wrapperScrolled]} pointerEvents="box-none">
            
            {/* ── TOP BAR (Orange) ── */}
            {Platform.OS === 'web' && !isScrolled && (
                <View style={styles.topBar}>
                    <View style={styles.container}>
                        <View style={styles.topBarContent}>
                            <View style={styles.socialIcons}>
                                <TouchableOpacity style={styles.socialBtn}><FontAwesome5 name="facebook-f" size={14} color="#FFF" /></TouchableOpacity>
                                <TouchableOpacity style={styles.socialBtn}><FontAwesome5 name="instagram" size={14} color="#FFF" /></TouchableOpacity>
                                <TouchableOpacity style={styles.socialBtn}><FontAwesome5 name="linkedin-in" size={14} color="#FFF" /></TouchableOpacity>
                                <TouchableOpacity style={styles.socialBtn}><FontAwesome5 name="twitter" size={14} color="#FFF" /></TouchableOpacity>
                                <TouchableOpacity style={styles.socialBtn}><FontAwesome5 name="whatsapp" size={14} color="#FFF" /></TouchableOpacity>
                            </View>
                            <View style={styles.topLinks}>
                                {topNavLinks.map((link, i) => (
                                    <TouchableOpacity key={i} style={styles.topLinkBtn}>
                                        <Text style={styles.topLinkText}>{link}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </View>
                </View>
            )}

            {/* ── MAIN BAR (White) ── */}
            <View style={[
                styles.navbar,
                isScrolled && styles.navbarScrolled,
            ]}>
                <View style={[styles.container, styles.mainBarContent]}>
                    {/* Logo */}
                    <Pressable onPress={() => onNavigate && onNavigate('Home')} style={styles.logoRow}>
                        <View style={styles.logoBadge}><Text style={styles.logoBadgeText}>S</Text></View>
                        <View>
                            <Text style={styles.logoText}>SRIT</Text>
                            <Text style={styles.logoSubtext}>ANANTAPUR</Text>
                        </View>
                    </Pressable>

                    {/* Desktop nav */}
                    {Platform.OS === 'web' && (
                        <View style={styles.desktopNav}>
                            {navItems.map((item) => (
                                <Pressable 
                                    key={item.section}
                                    onHoverIn={() => {
                                        if (item.hasMegaMenu) setActiveMegaMenu(item.label);
                                        else setActiveMegaMenu(null);
                                    }}
                                >
                                    <Pressable
                                        onPress={() => handleNavItemPress(item)}
                                        style={styles.navLinkWrap}
                                    >
                                        <Text style={[
                                            styles.navLinkText,
                                            (activeSection === item.section || activeMegaMenu === item.label) && { color: theme.colors.primary },
                                        ]}>
                                            {item.label}
                                        </Text>
                                        {item.hasMegaMenu && <ChevronDown size={14} color={activeMegaMenu === item.label ? theme.colors.primary : theme.colors.textSecondary} style={{ marginLeft: 4 }} />}
                                    </Pressable>
                                </Pressable>
                            ))}
                        </View>
                    )}

                    {/* Mobile hamburger */}
                    {Platform.OS !== 'web' && (
                        <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)} style={styles.hamburger}>
                            <View style={[styles.hamburgerLine, { backgroundColor: theme.colors.text }]} />
                            <View style={[styles.hamburgerLine, { width: menuOpen ? 24 : 16, backgroundColor: theme.colors.text }]} />
                            <View style={[styles.hamburgerLine, { backgroundColor: theme.colors.text }]} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* Mega Menu Dropdown */}
            {Platform.OS === 'web' && activeMegaMenu && (
                <Pressable 
                    style={styles.megaMenuContainer}
                    onHoverOut={() => setActiveMegaMenu(null)}
                >
                    <Animated.View style={[
                        styles.megaMenuInner,
                        {
                            opacity: megaMenuAnim,
                            transform: [{ translateY: megaMenuAnim.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] }) }]
                        }
                    ]}>
                        <View style={styles.megaMenuGrid}>
                            <View style={styles.megaMenuImageWrap}>
                                <Image source={{ uri: activeMegaMenu === 'Academics' ? academicsMegaMenu.image : campusMegaMenu.image }} style={styles.megaMenuImage} />
                                <View style={styles.megaMenuOverlay}>
                                    <Text style={styles.megaMenuImageTitle}>{activeMegaMenu === 'Academics' ? academicsMegaMenu.title : campusMegaMenu.title}</Text>
                                    <Pressable style={styles.megaMenuBtn} onPress={() => onNavigate && onNavigate(activeMegaMenu === 'Academics' ? 'Academics' : 'Events')}>
                                        <Text style={styles.megaMenuBtnText}>Explore All</Text>
                                    </Pressable>
                                </View>
                            </View>
                            <View style={styles.megaMenuLinksGrid}>
                                {(activeMegaMenu === 'Academics' ? academicsMegaMenu.links : campusMegaMenu.links).map((link, idx) => (
                                    <Pressable key={idx} style={styles.megaMenuLinkWrap}>
                                        <Text style={styles.megaMenuLinkText}>{link}</Text>
                                    </Pressable>
                                ))}
                            </View>
                        </View>
                    </Animated.View>
                </Pressable>
            )}

            {/* Mobile dropdown */}
            {Platform.OS !== 'web' && (
                <Animated.View style={[
                    styles.mobileMenu,
                    {
                        maxHeight: menuAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 400] }),
                        opacity: menuAnim,
                    }
                ]}>
                    {navItems.map((item) => (
                        <Pressable
                            key={item.section}
                            onPress={() => handleNavItemPress(item)}
                            style={[styles.mobileMenuItem, activeSection === item.section && styles.mobileMenuItemActive]}
                        >
                            <Text style={[styles.mobileMenuText, activeSection === item.section && { color: theme.colors.primary }]}>
                                {item.label}
                            </Text>
                        </Pressable>
                    ))}
                    <Pressable style={styles.mobileApplyBtn} onPress={() => onNavClick && onNavClick('Admissions')}>
                        <Text style={styles.mobileApplyText}>Apply Now →</Text>
                    </Pressable>
                </Animated.View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 9999 },
    wrapperScrolled: {
        ...(Platform.OS === 'web' ? { position: 'fixed' as any } : {}),
    },
    container: {
        width: '100%',
        maxWidth: 1400,
        alignSelf: 'center',
    },
    
    // TOP BAR
    topBar: {
        backgroundColor: theme.colors.primary, // Orange theme
        width: '100%',
        paddingVertical: 10,
        paddingHorizontal: Platform.select({ web: 40, default: 20 }),
    },
    topBarContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    socialIcons: { flexDirection: 'row', gap: 16 },
    socialBtn: { opacity: 0.9 },
    topLinks: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
    topLinkBtn: {},
    topLinkText: { color: '#FFF', fontSize: 11, fontWeight: '600', letterSpacing: 0.5 },

    // MAIN BAR
    navbar: {
        backgroundColor: '#FFF', // White background
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
        paddingHorizontal: Platform.select({ web: 40, default: 20 }),
        paddingVertical: Platform.select({ web: 16, default: 14 }),
    },
    navbarScrolled: {
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 5,
    },
    mainBarContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    // LOGO
    logoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    logoBadge: { width: 40, height: 40, borderRadius: 8, backgroundColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center' },
    logoBadgeText: { color: '#FFF', fontSize: 22, fontWeight: '900' },
    logoText: { fontSize: 24, fontWeight: '900', letterSpacing: 1, color: theme.colors.primary },
    logoSubtext: { fontSize: 10, fontWeight: '600', color: theme.colors.textMuted, letterSpacing: 1.5 },

    // DESKTOP NAV
    desktopNav: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    navLinkWrap: {
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    navLinkText: { fontSize: 15, fontWeight: '700', color: theme.colors.text },

    // Mega Menu Styles
    megaMenuContainer: {
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        paddingTop: 10,
        paddingBottom: 40,
        paddingHorizontal: 60,
    },
    megaMenuInner: {
        backgroundColor: 'rgba(255,255,255,1)',
        borderRadius: 16,
        padding: 16,
        ...theme.shadows.xl,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    } as any,
    megaMenuGrid: { flexDirection: 'row', gap: 40, height: 300 },
    megaMenuImageWrap: { flex: 1.5, borderRadius: 12, overflow: 'hidden', position: 'relative' },
    megaMenuImage: { ...StyleSheet.absoluteFillObject },
    megaMenuOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
        padding: 30,
    },
    megaMenuImageTitle: {
        color: '#FFF',
        fontSize: 32,
        fontWeight: '900',
        lineHeight: 40,
        marginBottom: 20,
    },
    megaMenuBtn: { backgroundColor: theme.colors.primary, alignSelf: 'flex-start', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
    megaMenuBtnText: { color: '#FFF', fontWeight: '800' },
    megaMenuLinksGrid: { flex: 2, paddingVertical: 20, paddingRight: 40, flexDirection: 'row', flexWrap: 'wrap' },
    megaMenuLinkWrap: { width: '50%', paddingVertical: 16 },
    megaMenuLinkText: { fontSize: 16, color: theme.colors.textSecondary, fontWeight: '600' },

    // Mobile
    hamburger: { gap: 5, padding: 8 },
    hamburgerLine: { height: 2, width: 24, borderRadius: 1 } as any,
    mobileMenu: { backgroundColor: '#FFF', overflow: 'hidden', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    mobileMenuItem: { paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
    mobileMenuItemActive: { backgroundColor: '#FFF9F6' },
    mobileMenuText: { fontSize: 16, fontWeight: '600', color: theme.colors.text },
    mobileApplyBtn: { margin: 16, backgroundColor: theme.colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    mobileApplyText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
