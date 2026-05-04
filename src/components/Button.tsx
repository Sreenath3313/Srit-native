import React, { useState } from 'react';
import { Text, StyleSheet, Pressable, ViewStyle, TextStyle, Platform } from 'react-native';
import { theme } from '../styles/theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'ghost' | 'outline';
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant = 'primary', style, textStyle }) => {
    const [isHovered, setIsHovered] = useState(false);

    const getDynamicStyle = () => {
        switch (variant) {
            case 'primary':
                return {
                    backgroundColor: isHovered ? theme.colors.primarySoft : theme.colors.primary,
                    borderColor: 'transparent',
                };
            case 'ghost':
                return {
                    backgroundColor: isHovered ? theme.colors.surface : 'transparent',
                    borderColor: theme.colors.surface,
                };
            case 'outline':
                return {
                    backgroundColor: isHovered ? theme.colors.backgroundAlt : 'transparent',
                    borderColor: theme.colors.primary,
                };
            default:
                return {};
        }
    };

    const getDynamicTextStyle = () => {
        if (variant === 'ghost' && isHovered) {
            return { color: theme.colors.secondary };
        }
        if (variant === 'ghost') {
            return { color: theme.colors.surface };
        }
        if (variant === 'outline') {
            return { color: theme.colors.primary };
        }
        return { color: theme.colors.surface };
    };

    return (
        <Pressable
            style={[
                styles.button,
                styles[variant],
                getDynamicStyle(),
                isHovered && Platform.OS === 'web' && styles.hoverElevation,
                style,
            ]}
            onPress={onPress}
            onHoverIn={() => setIsHovered(true)}
            onHoverOut={() => setIsHovered(false)}
        >
            <Text style={[styles.text, getDynamicTextStyle(), textStyle]}>
                {title}
            </Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 4, // Sharp, academic feel
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    primary: {
        backgroundColor: theme.colors.primary,
        borderColor: 'transparent',
    },
    ghost: {
        backgroundColor: 'transparent',
        borderColor: theme.colors.surface,
    },
    outline: {
        backgroundColor: 'transparent',
        borderColor: theme.colors.primary,
    },
    hoverElevation: {
        transform: [{ translateY: -2 }],
        ...theme.shadows.sm,
    },
    text: {
        fontSize: theme.typography.sizes.md,
        fontWeight: theme.typography.weights.semibold as any,
        textAlign: 'center',
    },
});
