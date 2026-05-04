import React, { useRef, useState } from 'react';
import { Animated, Platform, ViewStyle, StyleProp } from 'react-native';

interface Props {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    depth?: number; // How much it tilts. Higher is more tilt. Default 7.
}

export const TiltCard: React.FC<Props> = ({ children, style, depth = 7 }) => {
    const rotateX = useRef(new Animated.Value(0)).current;
    const rotateY = useRef(new Animated.Value(0)).current;
    const [isHovering, setIsHovering] = useState(false);

    if (Platform.OS !== 'web') {
        // Fallback for native devices
        return <Animated.View style={style}>{children}</Animated.View>;
    }

    const handleMouseMove = (e: any) => {
        if (!isHovering) return;
        const rect = e.target.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate rotation between -depth and +depth
        const rX = -((y / height) * depth - depth / 2); // Invert Y for native-like tilt
        const rY = (x / width) * depth - depth / 2;

        Animated.timing(rotateX, { toValue: rX, duration: 50, useNativeDriver: false }).start();
        Animated.timing(rotateY, { toValue: rY, duration: 50, useNativeDriver: false }).start();
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        Animated.spring(rotateX, { toValue: 0, friction: 5, useNativeDriver: false }).start();
        Animated.spring(rotateY, { toValue: 0, friction: 5, useNativeDriver: false }).start();
    };

    const handleMouseEnter = () => {
        setIsHovering(true);
    };

    return (
        <Animated.View
            {...({
                onMouseMove: handleMouseMove,
                onMouseLeave: handleMouseLeave,
                onMouseEnter: handleMouseEnter,
            } as any)}
            style={[
                style,
                {
                    transform: [
                        { perspective: 1000 },
                        {
                            rotateX: rotateX.interpolate({
                                inputRange: [-100, 100],
                                outputRange: ['-100deg', '100deg'],
                            })
                        },
                        {
                            rotateY: rotateY.interpolate({
                                inputRange: [-100, 100],
                                outputRange: ['-100deg', '100deg'],
                            })
                        },
                        { scale: isHovering ? 1.01 : 1 }
                    ],
                    transitionProperty: 'transform',
                    transitionDuration: isHovering ? '0.1s' : '0.6s', // Smooth snap back, slight delay on track
                    transformStyle: 'preserve-3d',
                } as any
            ]}
        >
            {children}
        </Animated.View>
    );
};
