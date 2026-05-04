import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, User } from 'lucide-react-native';
import { theme } from '../styles/theme';

interface Props {
  navigation?: any;
}

export const MobileHeader: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          {/* Logo */}
          <TouchableOpacity
            style={styles.logoRow}
            onPress={() => navigation?.navigate('Home')}
            activeOpacity={0.8}
          >
            <View style={styles.logoBadge}>
              <Text style={styles.logoBadgeText}>S</Text>
            </View>
            <View>
              <Text style={styles.logoTitle}>SRIT</Text>
              <Text style={styles.logoSubtitle}>Anantapur</Text>
            </View>
          </TouchableOpacity>

          {/* Right Actions */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
              <Bell size={20} color="#fff" strokeWidth={2} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.8}>
              <User size={20} color="#fff" strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'rgba(9, 9, 11, 0.75)', // Glass dark
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
    ...(Platform.OS === 'web' ? { position: 'sticky' as any, top: 0, zIndex: 100, backdropFilter: 'blur(16px)' } : {}),
  },
  container: {
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 8, // Reduced padding
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 32, // Reduced from 36
    height: 32,
    borderRadius: 8,
    backgroundColor: theme.colors.primary, // Vibrant Orange
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  logoBadgeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: theme.typography.weights.bold,
  },
  logoTitle: {
    fontSize: 16,
    fontWeight: theme.typography.weights.bold,
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  logoSubtitle: {
    fontSize: 11,
    color: '#a1a1aa',
    fontWeight: theme.typography.weights.medium,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 36, // Reduced from 40
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  notifDot: {
    position: 'absolute',
    top: 6,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    borderWidth: 1.5,
    borderColor: '#09090b', // Match glass dark bg
  },
});
