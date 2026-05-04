import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing, Dimensions, Platform } from 'react-native';

interface Props {
    children: React.ReactNode;
    speed?: number; // duration in ms for one full cycle
}

export const InfiniteMarquee: React.FC<Props> = ({ children, speed = 20000 }) => {
    const scrollX = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const startAnimation = () => {
            scrollX.setValue(0);
            Animated.timing(scrollX, {
                toValue: -1,
                duration: speed,
                easing: Easing.linear,
                useNativeDriver: true,
            }).start(({ finished }) => {
                if (finished) startAnimation();
            });
        };

        startAnimation();
    }, [speed, scrollX]);

    return (
        <View style={styles.container}>
            {/* The animated flex container needs to be very wide, so we render children twice and slide it smoothly */}
            <Animated.View style={[
                styles.scroller,
                {
                    transform: [
                        {
                            translateX: scrollX.interpolate({
                                inputRange: [-1, 0],
                                outputRange: ['-50%', '0%'] // Translate exactly half its width (which holds the duplicated children)
                            })
                        }
                    ]
                }
            ]}>
                <View style={styles.row}>{children}</View>
                <View style={styles.row}>{children}</View>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        overflow: 'hidden',
    },
    scroller: {
        flexDirection: 'row',
        width: '200%', // 2x to ensure enough space to shift 50%
    },
    row: {
        width: '50%', // Each children block takes half of the scroller
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
    }
});
