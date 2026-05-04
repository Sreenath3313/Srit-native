import React, { useEffect, useState, useRef } from 'react';
import { Text, Animated, StyleSheet, Easing } from 'react-native';

interface Props {
    target: number;
    duration?: number;
    style?: any;
    format?: (val: number) => string;
}

export const AnimatedCounter: React.FC<Props> = ({ target, duration = 2000, style, format }) => {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        animatedValue.addListener((v) => {
            setDisplayValue(Math.floor(v.value));
        });

        Animated.timing(animatedValue, {
            toValue: target,
            duration: duration,
            useNativeDriver: false,
            easing: Easing.out(Easing.cubic)
        }).start();

        return () => {
            animatedValue.removeAllListeners();
        };
    }, [target]);

    return (
        <Text style={style}>
            {format ? format(displayValue) : displayValue}
        </Text>
    );
};
