import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import { theme } from '../styles/theme';

interface DataPoint {
    label: string;
    value: number;
    color?: string;
}

interface Props {
    data: DataPoint[];
    maxValue?: number;
    title?: string;
    valuePrefix?: string;
    valueSuffix?: string;
}

export const AnimatedBarChart: React.FC<Props> = ({ data, maxValue, title, valuePrefix = '', valueSuffix = '' }) => {
    const computedMax = maxValue || Math.max(...data.map(d => d.value));
    const [animationTriggered, setAnimationTriggered] = useState(false);
    
    // Create animated values for each bar
    const animatedValues = useRef(data.map(() => new Animated.Value(0))).current;

    const handleHoverIn = () => {
        if (animationTriggered) return;
        setAnimationTriggered(true);
        const animations = data.map((_, i) =>
            Animated.timing(animatedValues[i], {
                toValue: 1,
                duration: 1000,
                delay: i * 150,
                useNativeDriver: false,
            })
        );
        Animated.stagger(150, animations).start();
    };

    // Auto trigger on mount for simplicity in this demo, but wrapped in a slightly delayed hover behavior simulation
    useEffect(() => {
        const timer = setTimeout(() => handleHoverIn(), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View 
            style={styles.container}
            {...(Platform.OS === 'web' ? { onMouseEnter: handleHoverIn } as any : {})}
        >
            {title && <Text style={styles.title}>{title}</Text>}
            
            <View style={styles.chartArea}>
                {data.map((item, index) => {
                    const heightPercent = (item.value / computedMax) * 100;
                    
                    return (
                        <View key={index} style={styles.barGroup}>
                            <View style={styles.barTrack}>
                                <Animated.View 
                                    style={[
                                        styles.barFill, 
                                        { 
                                            backgroundColor: item.color || theme.colors.primary,
                                            height: animatedValues[index].interpolate({
                                                inputRange: [0, 1],
                                                outputRange: ['0%', `${heightPercent}%`]
                                            })
                                        }
                                    ]} 
                                />
                            </View>
                            <Text style={styles.barLabel}>{item.label}</Text>
                            <Animated.Text style={[
                                styles.barValue,
                                {
                                    opacity: animatedValues[index],
                                    transform: [{
                                        translateY: animatedValues[index].interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [10, 0]
                                        })
                                    }]
                                }
                            ]}>
                                {valuePrefix}{item.value}{valueSuffix}
                            </Animated.Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 40,
        ...theme.shadows.lg,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: theme.colors.text,
        marginBottom: 40,
        letterSpacing: -0.5,
    },
    chartArea: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 300,
        gap: 20,
    },
    barGroup: {
        flex: 1,
        alignItems: 'center',
        height: '100%',
    },
    barTrack: {
        flex: 1,
        width: 60,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    barFill: {
        width: '100%',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
    },
    barLabel: {
        marginTop: 16,
        fontSize: 14,
        fontWeight: '700',
        color: theme.colors.textMuted,
    },
    barValue: {
        position: 'absolute',
        top: -30,
        fontSize: 16,
        fontWeight: '900',
        color: theme.colors.text,
    }
});
