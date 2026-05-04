import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Platform } from 'react-native';
import { Faculty } from '../data/faculty';
import { theme } from '../styles/theme';

interface Props {
    faculty: Faculty;
    onPress?: (id: string) => void;
}

export const FacultyCard: React.FC<Props> = ({ faculty, onPress }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Pressable
            style={[
                styles.card,
                isHovered && Platform.OS === 'web' && styles.cardHovered,
            ]}
            onPress={() => onPress && onPress(faculty.id)}
            onHoverIn={() => setIsHovered(true)}
            onHoverOut={() => setIsHovered(false)}
            disabled={!onPress}
        >
            <Image source={{ uri: faculty.image }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.name}>{faculty.name}</Text>
                <Text style={styles.designation}>{faculty.designation}</Text>
                <Text style={styles.research} numberOfLines={2}>
                    {faculty.researchFocus}
                </Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.md,
        overflow: 'hidden',
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: 'transparent',
        ...theme.shadows.sm,
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
        transform: [{ translateY: 0 }],
    },
    cardHovered: {
        transform: [{ translateY: -2 }],
        borderColor: theme.colors.primaryLight,
        ...theme.shadows.md,
    },
    image: {
        width: 64,
        height: 64,
        borderRadius: 32,
        marginRight: theme.spacing.md,
    },
    content: {
        flex: 1,
    },
    name: {
        fontSize: theme.typography.sizes.md,
        fontWeight: theme.typography.weights.semibold as any,
        color: theme.colors.text,
    },
    designation: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.primary,
        marginBottom: 4,
        fontWeight: theme.typography.weights.medium as any,
    },
    research: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textMuted,
        textAlign: 'justify',
    },
});
