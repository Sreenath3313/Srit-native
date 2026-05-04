import React, { useRef, useState } from 'react';
import { ScrollView, View, StyleSheet, Platform, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { theme } from '../styles/theme';

interface CarouselProps {
    data: any[];
    renderItem: (item: any, index: number) => React.ReactNode;
    itemWidth: number;
    gap?: number;
}

export const Carousel: React.FC<CarouselProps> = ({ data, renderItem, itemWidth, gap = 20 }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef<ScrollView>(null);

    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollPosition / (itemWidth + gap));
        setActiveIndex(index);
    };

    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={itemWidth + gap}
                decelerationRate="fast"
                contentContainerStyle={{ paddingHorizontal: gap, gap }}
                onScroll={onScroll}
                scrollEventThrottle={16}
                // Optional: For web we could add mouse dragging, but ScrollView works reasonably well with trackpads
            >
                {data.map((item, index) => (
                    <View key={index} style={{ width: itemWidth }}>
                        {renderItem(item, index)}
                    </View>
                ))}
            </ScrollView>
            
            {/* Pagination Indicators */}
            <View style={styles.pagination}>
                {data.map((_, i) => (
                    <View
                        key={i}
                        style={[
                            styles.dot,
                            activeIndex === i && styles.activeDot
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginVertical: 20,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        transitionProperty: 'all',
        transitionDuration: '0.3s',
    } as any,
    activeDot: {
        width: 24,
        backgroundColor: theme.colors.primary,
    },
});
