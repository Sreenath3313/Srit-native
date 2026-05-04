import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Platform, Image } from 'react-native';
import { Department } from '../data/departments';
import { theme } from '../styles/theme';

interface Props {
    department: Department;
    onPress: (id: string) => void;
}

export const DepartmentCard: React.FC<Props> = ({ department, onPress }) => {
    const [isHovered, setIsHovered] = useState(false);

    const handleHoverIn = () => {
        setIsHovered(true);
    };

    const handleHoverOut = () => {
        setIsHovered(false);
    };

    return (
        <Pressable
            style={[
                styles.card,
                isHovered && Platform.OS === 'web' && styles.cardHovered,
            ]}
            onPress={() => onPress(department.id)}
            onHoverIn={handleHoverIn}
            onHoverOut={handleHoverOut}
        >
            <Image
                source={{ uri: department.image }}
                style={styles.image}
            />
            <View style={styles.content}>
                <Text style={styles.title}>{department.name}</Text>
                <Text style={styles.overview} numberOfLines={2}>
                    {department.overview}
                </Text>
                <View style={styles.statsContainer}>
                    <View style={styles.statBadge}>
                        <Text style={styles.statText}>{department.facultyCount} Faculty</Text>
                    </View>
                    <View style={styles.statBadge}>
                        <Text style={styles.statText}>{department.studentsCount} Students</Text>
                    </View>
                </View>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.md,
        overflow: 'hidden',
        marginBottom: theme.spacing.lg,
        borderWidth: 1,
        borderColor: 'transparent',
        ...theme.shadows.md,
        transform: [{ translateY: 0 }],
    },
    cardHovered: {
        transform: [{ translateY: -4 }],
        borderColor: theme.colors.primaryLight,
        ...theme.shadows.lg,
    },
    image: {
        width: '100%',
        height: 160,
    },
    content: {
        padding: theme.spacing.md,
    },
    title: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: theme.typography.weights.bold as any,
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    overview: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textMuted,
        lineHeight: 20,
        marginBottom: theme.spacing.md,
        textAlign: 'justify',
    },
    statsContainer: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
    },
    statBadge: {
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: 4,
        borderRadius: theme.borderRadius.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.backgroundNeutral,
    },
    statText: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.secondary,
        fontWeight: theme.typography.weights.medium as any,
    },
});
