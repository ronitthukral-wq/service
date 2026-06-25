import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius } from '../constants/theme';

/**
 * ShopCard — displayed in the Home screen's shop list.
 * Shows name, tags, rating, distance, turnaround, pricing model, open/closed state.
 */
export default function ShopCard({ shop, onPress }) {
  const isClosed = !shop.isOpen;

  return (
    <TouchableOpacity
      style={[styles.card, isClosed && styles.cardClosed]}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityLabel={`${shop.name}, ${isClosed ? 'closed' : 'open'}`}
    >
      {/* Shop avatar placeholder */}
      <View style={[styles.avatar, isClosed && styles.avatarClosed]}>
        <Text style={styles.avatarText}>{shop.name.charAt(0)}</Text>
      </View>

      <View style={styles.body}>
        {/* Top row: name + closed badge */}
        <View style={styles.nameRow}>
          <Text style={[styles.name, isClosed && styles.nameClosed]} numberOfLines={1}>
            {shop.name}
          </Text>
          {isClosed && (
            <View style={styles.closedBadge}>
              <Text style={styles.closedBadgeText}>Closed</Text>
            </View>
          )}
        </View>

        {/* Tags */}
        <Text style={styles.tags} numberOfLines={1}>
          {shop.tags.join(' · ')}
        </Text>

        {/* Meta row */}
        <View style={styles.meta}>
          <Ionicons name="star" size={12} color={Colors.ink} />
          <Text style={styles.metaText}>{shop.rating}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{shop.reviewCount} reviews</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{shop.distanceKm} km</Text>
        </View>

        {/* Bottom row: turnaround + pricing */}
        <View style={styles.bottomRow}>
          <View style={styles.pill}>
            <Ionicons name="time-outline" size={11} color={Colors.muted} />
            <Text style={styles.pillText}>{shop.turnaroundLabel}</Text>
          </View>
          <View style={styles.pill}>
            <Text style={styles.pillText}>{shop.priceDisplay}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  cardClosed: {
    opacity: 0.6,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: Radius.md,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    flexShrink: 0,
  },
  avatarClosed: {
    backgroundColor: Colors.faint,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
  },
  body: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.ink,
    flex: 1,
  },
  nameClosed: {
    color: Colors.faint,
  },
  closedBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  closedBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.muted,
  },
  tags: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: Spacing.xs,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.sm,
  },
  metaText: {
    fontSize: 12,
    color: Colors.muted,
  },
  metaDot: {
    fontSize: 12,
    color: Colors.faint,
  },
  bottomRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.muted,
  },
});
