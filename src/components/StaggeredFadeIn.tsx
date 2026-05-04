import React, { Children } from 'react';
import { Animated, View, ViewStyle } from 'react-native';

interface StaggeredFadeInProps {
    children: React.ReactNode;
    scrollY?: Animated.Value;
    triggerY?: number;
    staggerDelay?: number;
    style?: ViewStyle | ViewStyle[];
}

export const StaggeredFadeIn: React.FC<StaggeredFadeInProps> = ({ 
    children, 
    scrollY, 
    triggerY, 
    staggerDelay = 80,
    style 
}) => {
    if (!scrollY || typeof triggerY === 'undefined' || triggerY === 0) {
        return <View style={style}>{children}</View>;
    }

    return (
        <View style={style}>
            {Children.map(children, (child, index) => {
                // Offset the trigger point for each subsequent item
                const itemTriggerY = triggerY + (index * staggerDelay);
                
                const opacity = scrollY.interpolate({
                    inputRange: [Math.max(0, itemTriggerY - 800), Math.max(0, itemTriggerY - 400)],
                    outputRange: [0, 1],
                    extrapolate: 'clamp',
                });

                const translateY = scrollY.interpolate({
                    inputRange: [Math.max(0, itemTriggerY - 800), Math.max(0, itemTriggerY - 400)],
                    outputRange: [50, 0],
                    extrapolate: 'clamp',
                });

                return (
                    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
                        {child}
                    </Animated.View>
                );
            })}
        </View>
    );
};
