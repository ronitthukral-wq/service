import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { fetchCurrentCustomer } from '../../src/api';
import { Colors, Spacing, Radius } from '../../src/constants/theme';

const MENU_ITEMS = [
  { id: 'addresses', label: 'Saved Addresses', icon: 'location-outline' },
  { id: 'payment', label: 'Payment Methods', icon: 'card-outline' },
  { id: 'offers', label: 'Offers & Promo Codes', icon: 'pricetag-outline' },
  { id: 'help', label: 'Help & Support', icon: 'help-circle-outline' },
  { id: 'terms', label: 'Terms & Privacy', icon: 'document-text-outline' },
];

export default function ProfileScreen() {
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    fetchCurrentCustomer().then(({ data }) => setCustomer(data));
  }, []);

  const handleMenuTap = (item) => {
    // Placeholder — non-functional in MVP
    Alert.alert(item.label, 'This feature is coming soon.');
  };

  const handleLogOut = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => {} },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Profile</Text>

        {/* Avatar + info */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {customer?.avatarInitial ?? '?'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{customer?.name ?? '—'}</Text>
            <Text style={styles.phone}>{customer?.phone ?? '—'}</Text>
            <Text style={styles.email}>{customer?.email ?? '—'}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Menu items */}
        <View style={styles.menuSection}>
          {MENU_ITEMS.map((item, idx) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                idx < MENU_ITEMS.length - 1 && styles.menuItemBorder,
              ]}
              onPress={() => handleMenuTap(item)}
              activeOpacity={0.6}
              accessibilityLabel={item.label}
            >
              <View style={styles.menuLeft}>
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon} size={18} color={Colors.ink} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={Colors.faint} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.divider} />

        {/* Log out */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogOut}
          activeOpacity={0.7}
          accessibilityLabel="Log out"
        >
          <Ionicons name="log-out-outline" size={18} color={Colors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        {/* App version */}
        <Text style={styles.version}>PressGO v1.0.0 · Customer App</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: 60,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.5,
    marginBottom: Spacing.xl,
  },
  // Profile header
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.ink,
  },
  phone: {
    fontSize: 14,
    color: Colors.muted,
  },
  email: {
    fontSize: 13,
    color: Colors.faint,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
    marginBottom: Spacing.lg,
  },
  // Menu
  menuSection: {
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.paper,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  menuIcon: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.ink,
  },
  // Log out
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.danger,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.faint,
  },
});
