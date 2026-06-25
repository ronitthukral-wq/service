import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';

// Maps every order status to { label, color, bg }
const STATUS_CONFIG = {
  placed: {
    label: 'Order Placed',
    color: Colors.warning,
    bg: '#FFF5E6',
  },
  accepted: {
    label: 'Accepted',
    color: Colors.success,
    bg: '#E8F5EE',
  },
  rejected: {
    label: 'Rejected',
    color: Colors.danger,
    bg: '#FCEAEA',
  },
  rider_assigned: {
    label: 'Rider Assigned',
    color: Colors.warning,
    bg: '#FFF5E6',
  },
  picked_up_from_customer: {
    label: 'Picked Up',
    color: Colors.warning,
    bg: '#FFF5E6',
  },
  at_shop: {
    label: 'At Shop',
    color: Colors.warning,
    bg: '#FFF5E6',
  },
  in_progress: {
    label: 'Being Cleaned',
    color: Colors.warning,
    bg: '#FFF5E6',
  },
  ready_for_pickup: {
    label: 'Ready',
    color: Colors.success,
    bg: '#E8F5EE',
  },
  rider_assigned_return: {
    label: 'Out for Delivery',
    color: Colors.warning,
    bg: '#FFF5E6',
  },
  out_for_delivery: {
    label: 'Out for Delivery',
    color: Colors.warning,
    bg: '#FFF5E6',
  },
  delivered: {
    label: 'Delivered',
    color: Colors.success,
    bg: '#E8F5EE',
  },
  cancelled: {
    label: 'Cancelled',
    color: Colors.danger,
    bg: '#FCEAEA',
  },
};

export default function StatusBadge({ status, size = 'md' }) {
  const config = STATUS_CONFIG[status] ?? {
    label: status ?? 'Unknown',
    color: Colors.muted,
    bg: Colors.surface,
  };

  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg },
        isSmall && styles.badgeSm,
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: config.color },
          isSmall && styles.labelSm,
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  badgeSm: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  labelSm: {
    fontSize: 11,
  },
});
