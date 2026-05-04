import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Platform, Animated, Easing } from 'react-native';
import { theme } from '../styles/theme';

export const CustomCursor = () => {
    if (Platform.OS !== 'web') return null;

    const [position] = useState(new Animated.ValueXY({ x: -100, y: -100 }));
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        const updatePosition = (e: any) => {
            Animated.timing(position, {
                toValue: { x: e.clientX, y: e.clientY },
                duration: 50,
                easing: Easing.linear,
                useNativeDriver: false, // We must use false since we are using position absolute coords dynamically in a web context
            }).start();
        };

        const handleMouseOver = (e: any) => {
            if (e.target && (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button') || e.target.style?.cursor === 'pointer')) {
                setHovering(true);
            } else {
                setHovering(false);
            }
        };

        window.addEventListener('mousemove', updatePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updatePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    // Hide native cursor globally
    useEffect(() => {
        const style = document.createElement('style');
        style.innerHTML = `
            * { cursor: none !important; }
        `;
        document.head.appendChild(style);
        return () => { document.head.removeChild(style); };
    }, []);

    const size = hovering ? 40 : 20;

    return (
        <Animated.View
            style={[
                styles.cursor,
                {
                    left: position.x,
                    top: position.y,
                    transform: [
                        { translateX: hovering ? -20 : -10 },
                        { translateY: hovering ? -20 : -10 },
                    ],
                    width: size,
                    height: size,
                    backgroundColor: hovering ? 'rgba(255, 94, 0, 0.4)' : theme.colors.primary,
                    borderColor: hovering ? theme.colors.primary : 'transparent',
                    borderWidth: hovering ? 2 : 0,
                }
            ]}
            pointerEvents="none"
        />
    );
};

const styles = StyleSheet.create({
    cursor: {
        position: 'fixed' as any,
        borderRadius: 100,
        zIndex: 99999,
        pointerEvents: 'none', // Critical so it doesn't block clicks
        transitionProperty: 'width, height, background-color, border-color',
        transitionDuration: '0.2s',
        transitionTimingFunction: 'ease-out',
    } as any,
});
