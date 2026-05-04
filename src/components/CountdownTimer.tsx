import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { theme } from '../styles/theme';

interface Props {
    targetDate: Date;
    title?: string;
}

export const CountdownTimer: React.FC<Props> = ({ targetDate, title = "Admissions Close In" }) => {
    const calculateTimeLeft = () => {
        const difference = +targetDate - +new Date();
        let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    const formatNumber = (num: number) => num.toString().padStart(2, '0');

    return (
        <View style={styles.container}>
            {title && <Text style={styles.title}>{title}</Text>}
            <View style={styles.timeWrapper}>
                {[
                    { label: 'DAYS', value: timeLeft.days },
                    { label: 'HOURS', value: timeLeft.hours },
                    { label: 'MINUTES', value: timeLeft.minutes },
                    { label: 'SECONDS', value: timeLeft.seconds },
                ].map((item, index) => (
                    <React.Fragment key={item.label}>
                        <View style={styles.timeBox}>
                            <Text style={styles.timeValue}>{formatNumber(item.value)}</Text>
                            <Text style={styles.timeLabel}>{item.label}</Text>
                        </View>
                        {index < 3 && <Text style={styles.divider}>:</Text>}
                    </React.Fragment>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: theme.spacing.lg,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'flex-start',
        ...(Platform.OS === 'web' ? { backdropFilter: 'blur(10px)' } as any : {}),
    },
    title: {
        color: theme.colors.primary,
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        marginBottom: 12,
    },
    timeWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    timeBox: {
        alignItems: 'center',
        minWidth: 60,
    },
    timeValue: {
        color: '#FFF',
        fontSize: 32,
        fontWeight: '900',
        lineHeight: 36,
    },
    timeLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginTop: 4,
    },
    divider: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 24,
        fontWeight: 'bold',
        marginHorizontal: 8,
        paddingBottom: 16,
    },
});
