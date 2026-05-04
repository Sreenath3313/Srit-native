import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, Platform, Dimensions } from 'react-native';
import { theme } from '../styles/theme';
import { Feather } from '@expo/vector-icons';

interface Props {
    newsItems: string[];
}

export const NewsTicker: React.FC<Props> = ({ newsItems }) => {
    const scrollX = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const startAnimation = () => {
            scrollX.setValue(0);
            Animated.timing(scrollX, {
                toValue: -1,
                duration: 30000,
                easing: Easing.linear,
                useNativeDriver: true,
            }).start(({ finished }) => {
                if (finished) startAnimation();
            });
        };

        startAnimation();
    }, [scrollX]);

    const content = (
        <View style={styles.scrollContent}>
            {newsItems.map((item, index) => (
                <View key={`1-${index}`} style={styles.newsItem}>
                    <View style={styles.dot} />
                    <Text style={styles.newsText}>{item}</Text>
                </View>
            ))}
            {/* Duplicated for smooth loop */}
             {newsItems.map((item, index) => (
                <View key={`2-${index}`} style={styles.newsItem}>
                    <View style={styles.dot} />
                    <Text style={styles.newsText}>{item}</Text>
                </View>
            ))}
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.sidebar}>
                <Feather name="bell" size={14} color="#FFF" style={{ marginRight: 6 }} />
                <Text style={styles.sidebarText}>LATEST UPDATES</Text>
            </View>
            <View style={styles.tickerContainer}>
                <Animated.View style={[
                    styles.scroller,
                    {
                        transform: [{
                            translateX: scrollX.interpolate({
                                inputRange: [-1, 0],
                                outputRange: ['-50%', '0%']
                            })
                        }]
                    }
                ]}>
                    {content}
                </Animated.View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#111',
        flexDirection: 'row',
        height: Platform.select({ web: 36, default: 32 }),
        overflow: 'hidden',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
        zIndex: 201, // Above navbar
    },
    sidebar: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 16,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        zIndex: 10,
    },
    sidebarText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
    },
    tickerContainer: {
        flex: 1,
        overflow: 'hidden',
        justifyContent: 'center',
    },
    scroller: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '200%', // Because duplicate items inside content
    },
    scrollContent: {
        flexDirection: 'row',
        width: '50%',
        justifyContent: 'space-around',
    },
    newsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 30,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: theme.colors.primary,
        marginRight: 10,
    },
    newsText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 13,
        fontWeight: '500',
    },
});
