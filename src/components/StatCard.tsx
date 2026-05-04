import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, Pressable } from 'react-native';
import { theme } from '../styles/theme';

interface Props {
    title: string;
    value: string | number;
    icon: string;  // emoji or text icon
    color?: string;
    onPress?: () => void;
}

export const StatCard: React.FC<Props> = ({ title, value, icon, color = theme.colors.primary, onPress }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Pressable
            style={[
                styles.card,
                isHovered && Platform.OS === 'web' && styles.cardHovered,
            ]}
            onPress={onPress}
            onHoverIn={() => setIsHovered(true)}
            onHoverOut={() => setIsHovered(false)}
            disabled={!onPress}
        >
            <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
                <Text style={{ fontSize: 22 }}>{icon}</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.value}>{value}</Text>
                <Text style={styles.title}>{title}</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        ...theme.shadows.sm,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: 'transparent',
        transform: [{ translateY: 0 }],
    },
    cardHovered: {
        transform: [{ translateY: -2 }],
        borderColor: theme.colors.primaryLight,
        ...theme.shadows.md,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    content: {
        flex: 1,
    },
    value: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: theme.typography.weights.bold as any,
        color: theme.colors.text,
    },
    title: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textMuted,
        fontWeight: theme.typography.weights.medium as any,
    },
});
