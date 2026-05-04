import React, { useState } from 'react';
import { View, StyleSheet, ViewStyle, Pressable, Platform, Animated } from 'react-native';
import { theme } from '../styles/theme';

interface BentoCardProps {
    children: React.ReactNode;
    style?: ViewStyle | ViewStyle[];
    onPress?: () => void;
    gradientBg?: boolean;
}

export const BentoCard: React.FC<BentoCardProps> = ({ children, style, onPress, gradientBg }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    // Smooth hover animation
    const scaleValue = React.useRef(new Animated.Value(1)).current;
    
    React.useEffect(() => {
        Animated.spring(scaleValue, {
            toValue: isHovered ? 1.02 : 1,
            friction: 7,
            tension: 40,
            useNativeDriver: true,
        }).start();
    }, [isHovered]);

    const CardContent = (
        <Animated.View
            style={[
                styles.card,
                gradientBg && styles.gradientBg, // Could use expo-linear-gradient but standard CSS works for web
                style,
                { transform: [{ scale: scaleValue }] }
            ]}
        >
            {/* Subtle inner shadow / border for depth */}
            <View style={styles.borderOverlay} />
            {children}
            
            {/* Hover shadow overlay on web */}
            {Platform.OS === 'web' && isHovered && <View style={styles.hoverGlow} />}
        </Animated.View>
    );

    if (onPress) {
        return (
            <Pressable
                onPress={onPress}
                onHoverIn={() => setIsHovered(true)}
                onHoverOut={() => setIsHovered(false)}
                style={{ flex: 1 }}
            >
                {CardContent}
            </Pressable>
        );
    }

    return (
        <View
            style={{ flex: 1 }}
            {...(Platform.OS === 'web' ? {
                onMouseEnter: () => setIsHovered(true),
                onMouseLeave: () => setIsHovered(false),
            } : {})}
        >
            {CardContent}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 32,
        padding: theme.spacing.xl,
        overflow: 'hidden',
        position: 'relative',
        flex: 1,
        // Default shadow
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        // Transition for non-animated properties on web
        transitionProperty: 'box-shadow, border-color',
        transitionDuration: '0.3s',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.03)',
    } as any,
    gradientBg: {
        backgroundColor: theme.colors.backgroundNeutral,
        // We can add intricate CSS backgrounds for web if needed
        ...(Platform.OS === 'web' ? { backgroundImage: `radial-gradient(circle at top right, rgba(248, 94, 0, 0.05), transparent 60%)` } as any : {})
    },
    borderOverlay: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 32,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.6)', // Glassy border highlight
        pointerEvents: 'none',
        zIndex: 10,
    },
    hoverGlow: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(248, 94, 0, 0.02)',
        pointerEvents: 'none',
        zIndex: 0,
    }
});
