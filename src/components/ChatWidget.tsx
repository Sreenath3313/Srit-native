import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, TextInput, ScrollView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { theme } from '../styles/theme';

export const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi there! I'm the SRIT Campus Assistant. How can I help you today?", isBot: true }
    ]);
    const [input, setInput] = useState('');
    const expandAnim = useRef(new Animated.Value(0)).current;
    const scrollViewRef = useRef<ScrollView>(null);

    const toggleChat = () => {
        const toValue = isOpen ? 0 : 1;
        Animated.spring(expandAnim, {
            toValue,
            friction: 8,
            tension: 50,
            useNativeDriver: false,
        }).start();
        setIsOpen(!isOpen);
    };

    const handleSend = () => {
        if (!input.trim()) return;
        
        const userMsg = { id: Date.now(), text: input, isBot: false };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate bot reply
        setTimeout(() => {
            setMessages(prev => [...prev, { 
                id: Date.now() + 1, 
                text: "Thanks for reaching out! A counselor will be with you shortly. For immediate help, check out our Admissions page.", 
                isBot: true 
            }]);
        }, 1000);
    };

    if (Platform.OS !== 'web') return null; // Web-only advanced feature for now

    return (
        <View style={styles.container} pointerEvents="box-none">
            {/* Chat Window */}
            <Animated.View style={[
                styles.chatWindow,
                {
                    opacity: expandAnim,
                    transform: [
                        { translateY: expandAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) },
                        { scale: expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }
                    ],
                    pointerEvents: isOpen ? 'auto' : 'none'
                }
            ]}>
                <View style={styles.header}>
                    <View style={styles.headerTitleWrap}>
                        <View style={styles.onlineDot} />
                        <Text style={styles.headerTitle}>Ask SRIT Assistant</Text>
                    </View>
                    <Pressable onPress={toggleChat}>
                        <Feather name="x" size={20} color="#FFF" />
                    </Pressable>
                </View>
                
                <ScrollView 
                    ref={scrollViewRef as any}
                    style={styles.msgArea} 
                    contentContainerStyle={{ padding: 16, gap: 12 }}
                    onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                >
                    {messages.map(m => (
                        <View key={m.id} style={[styles.msgBubble, m.isBot ? styles.msgBot : styles.msgUser]}>
                            <Text style={[styles.msgText, m.isBot ? { color: theme.colors.text } : { color: '#FFF' }]}>{m.text}</Text>
                        </View>
                    ))}
                </ScrollView>

                <View style={styles.inputArea}>
                    <TextInput 
                        style={styles.input} 
                        placeholder="Type a message..." 
                        placeholderTextColor="#999"
                        value={input}
                        onChangeText={setInput}
                        onSubmitEditing={handleSend}
                    />
                    <Pressable style={styles.sendBtn} onPress={handleSend}>
                        <Feather name="send" size={16} color="#FFF" />
                    </Pressable>
                </View>
            </Animated.View>

            {/* Floating FAB */}
            <Pressable style={styles.fab} onPress={toggleChat}>
                <Animated.View style={{ transform: [{ scale: expandAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) }], position: 'absolute' }}>
                    <Feather name="message-circle" size={28} color="#FFF" />
                </Animated.View>
                <Animated.View style={{ transform: [{ scale: expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }) }] }}>
                    <Feather name="chevron-down" size={28} color="#FFF" />
                </Animated.View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { position: 'absolute', bottom: 40, left: 40, zIndex: 9999 },
    fab: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: theme.colors.text,
        justifyContent: 'center',
        alignItems: 'center',
        ...theme.shadows.lg,
    },
    chatWindow: {
        position: 'absolute',
        bottom: 80,
        left: 0,
        width: 320,
        height: 480,
        backgroundColor: '#FFF',
        borderRadius: 24,
        overflow: 'hidden',
        ...theme.shadows.xl,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        display: 'flex',
    },
    header: {
        backgroundColor: theme.colors.primary,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    headerTitleWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#10b981' },
    headerTitle: { color: '#FFF', fontWeight: '800', fontSize: 16 },
    msgArea: { flex: 1, backgroundColor: '#FAFAFA' },
    msgBubble: { padding: 12, borderRadius: 16, maxWidth: '85%' },
    msgBot: { backgroundColor: '#E5E7EB', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
    msgUser: { backgroundColor: theme.colors.primary, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
    msgText: { fontSize: 14, lineHeight: 20 },
    inputArea: {
        padding: 16,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    input: { flex: 1, height: 40, backgroundColor: '#F3F4F6', borderRadius: 20, paddingHorizontal: 16, fontSize: 14, outlineStyle: 'none' } as any,
    sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center' },
});
