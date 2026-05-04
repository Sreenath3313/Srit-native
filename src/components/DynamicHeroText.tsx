import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';

interface DynamicHeroTextProps {
    text: string;
    style?: TextStyle | TextStyle[];
    containerStyle?: ViewStyle | ViewStyle[];
    delay?: number;
    staggerDuration?: number;
    animationDuration?: number;
}

export const DynamicHeroText: React.FC<DynamicHeroTextProps> = ({
    text,
    style,
    containerStyle,
    delay = 0,
    staggerDuration = 40,
    animationDuration = 800,
}) => {
    // Split the text into words only (filter out empty strings)
    const words = text.split(/\s+/).filter(w => w.length > 0);

    // Create an animated value for each word
    const animatedValues = useRef(words.map(() => new Animated.Value(0))).current;

    useEffect(() => {
        // Create an array of animations
        const animations = words.map((_, index) => {
            return Animated.timing(animatedValues[index], {
                toValue: 1,
                duration: animationDuration,
                useNativeDriver: true,
                delay: delay + index * staggerDuration,
            });
        });

        // Run the animations in parallel so each starts at its computed delay
        Animated.parallel(animations).start();

        return () => {
            animatedValues.forEach(val => val.stopAnimation());
        };
    }, []);

    return (
        <View style={[styles.container, containerStyle]}>
            {words.map((word, index) => {
                const translateY = animatedValues[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: [16, 0], // Move up by 16 units for subtlety
                });

                return (
                    <Animated.Text
                        key={index}
                        style={[
                            style,
                            {
                                opacity: animatedValues[index],
                                transform: [{ translateY }],
                            },
                        ]}
                    >
                        {word}{' '}
                    </Animated.Text>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
