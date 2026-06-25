import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius } from '../constants/theme';

/**
 * RiderCard — displayed on Order Detail when a rider is assigned.
 * Shows rider name and a call icon (no-op in MVP).
 */
export default function RiderCard({ rider }) {
  if (!rider) return null;

  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{rider.name.charAt(0)}</Text>
        </View>
        <View>
          <Text style={styles.label}>YOUR RIDER</Text>
          <Text style={styles.name}>{rider.name}</Text>
          <Text style={styles.phone}>{rider.phone}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.callBtn}
        activeOpacity={0.7}
        accessibilityLabel={`Call ${rider.name}`}
        onPress={() => {/* MVP: no-op */}}
      >
        <Ionicons name="call-outline" size={20} color={Colors.ink} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.paper,
    marginBottom: Spacing.lg,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.ink,
  },
  phone: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: 1,
  },
  callBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
