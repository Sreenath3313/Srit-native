import React from 'react';
import { View, ImageBackground, StyleSheet, ViewStyle, Platform } from 'react-native';

interface SectionWithBackgroundProps {
    imageUri: string;
    overlayOpacity?: number;
    children: React.ReactNode;
    style?: ViewStyle | ViewStyle[];
}

export const SectionWithBackground: React.FC<SectionWithBackgroundProps> = ({
    imageUri,
    overlayOpacity = 0.94,
    children,
    style,
}) => {
    return (
        <ImageBackground
            source={{ uri: imageUri }}
            style={[styles.container, style]}
            resizeMode="cover"
        >
            {/* Semi-transparent white overlay to keep content readable */}
            <View style={[styles.overlay, { opacity: overlayOpacity }]} />
            {/* Content rendered on top */}
            <View style={styles.content}>
                {children}
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        overflow: 'hidden',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#FFFFFF',
    },
    content: {
        position: 'relative',
        zIndex: 1,
    },
});
