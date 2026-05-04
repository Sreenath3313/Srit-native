import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, Linking, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { theme } from '../styles/theme';

export const FloatingQuickActions: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const expandAnim = useRef(new Animated.Value(0)).current;

    const toggleOpen = () => {
        const toValue = isOpen ? 0 : 1;
        Animated.spring(expandAnim, {
            toValue,
            friction: 6,
            tension: 40,
            useNativeDriver: true,
        }).start();
        setIsOpen(!isOpen);
    };

    const actions = [
        { label: 'Apply Now', icon: 'edit-3', color: '#f59e0b', action: () => Linking.openURL('#') },
        { label: 'Brochure', icon: 'download', color: '#10b981', action: () => Linking.openURL('#') },
        { label: 'Contact', icon: 'phone', color: '#3b82f6', action: () => Linking.openURL('tel:+1234567890') },
    ];

    return (
        <View style={styles.container} pointerEvents="box-none">
            {actions.map((item, index) => {
                const translateY = expandAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -60 * (index + 1)],
                });
                const scale = expandAnim.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [0, 0.5, 1],
                });

                return (
                    <Animated.View
                        key={item.label}
                        style={[
                            styles.actionButtonContainer,
                            {
                                transform: [{ translateY }, { scale }],
                                opacity: expandAnim,
                            }
                        ]}
                    >
                        {Platform.OS === 'web' && (
                            <View style={styles.actionLabel}>
                                <Text style={styles.actionLabelText}>{item.label}</Text>
                            </View>
                        )}
                        <Pressable style={[styles.actionButton, { backgroundColor: item.color }]} onPress={item.action}>
                            <Feather name={item.icon as any} size={20} color="#FFF" />
                        </Pressable>
                    </Animated.View>
                );
            })}

            <Pressable style={styles.mainFab} onPress={toggleOpen}>
                <Animated.View style={{ transform: [{ rotate: expandAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '45deg'] }) }] }}>
                    <Feather name="plus" size={28} color="#FFF" />
                </Animated.View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 40,
        right: 40,
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        zIndex: 999,
        pointerEvents: 'box-none',
    },
    mainFab: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
    },
    actionButtonContainer: {
        position: 'absolute',
        flexDirection: 'row',
        alignItems: 'center',
        right: 8,
        gap: 12,
    },
    actionButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    actionLabel: {
        backgroundColor: '#FFF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    actionLabelText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1f2937',
    },
});
