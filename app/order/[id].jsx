import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { fetchOrderById } from '../../src/api';
import OrderTracker from '../../src/components/OrderTracker';
import RiderCard from '../../src/components/RiderCard';
import StatusBadge from '../../src/components/StatusBadge';
import { Colors, Spacing, Radius } from '../../src/constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderById(id).then(({ data }) => {
      setOrder(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="small" color={Colors.ink} />
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Order not found.</Text>
      </View>
    );
  }

  const isPerKg = order.pricingModel === 'per_kg';
  const displayPrice = order.isPriceFinalized
    ? `₹${order.finalTotal ?? order.estimatedTotal}`
    : 'TBD';

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header info */}
      <View style={styles.headerBlock}>
        <Text style={styles.shopName}>{order.shopName}</Text>
        <View style={styles.headerMeta}>
          <Ionicons name="time-outline" size={13} color={Colors.muted} />
          <Text style={styles.metaText}>
            {order.pickupSlot.label} · {order.pickupSlot.timeRange}
          </Text>
        </View>
        <View style={styles.statusRow}>
          <StatusBadge status={order.status} />
          <Text style={styles.priceText}>{displayPrice}</Text>
        </View>
      </View>

      <Divider />

      {/* Rider card */}
      {order.rider && <RiderCard rider={order.rider} />}

      {/* Order tracker */}
      <Text style={styles.sectionLabel}>ORDER PROGRESS</Text>
      <OrderTracker status={order.status} />

      <Divider />

      {/* Items / weight summary */}
      <Text style={styles.sectionLabel}>
        {isPerKg ? 'WEIGHT SUMMARY' : 'ITEMS'}
      </Text>

      {isPerKg ? (
        <View style={styles.card}>
          <SummaryRow
            label="Estimated weight"
            value={`~${order.estimatedWeightKg} kg`}
          />
          {order.actualWeightKg != null && (
            <SummaryRow
              label="Actual weight"
              value={`${order.actualWeightKg} kg`}
            />
          )}
          <SummaryRow
            label={order.isPriceFinalized ? 'Final total' : 'Estimated total'}
            value={displayPrice}
            bold
          />
          {!order.isPriceFinalized && (
            <View style={styles.pendingNote}>
              <Ionicons name="information-circle-outline" size={14} color={Colors.muted} />
              <Text style={styles.pendingNoteText}>
                Final price will be confirmed after the shop weighs your load.
              </Text>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.card}>
          {order.items.map((item, i) => (
            <SummaryRow
              key={i}
              label={`${item.name} × ${item.qty}`}
              value={`₹${item.pricePerItem * item.qty}`}
            />
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{displayPrice}</Text>
          </View>
        </View>
      )}

      {/* Order ID */}
      <Text style={styles.orderId}>Order #{order.id}</Text>
    </ScrollView>
  );
}

function SummaryRow({ label, value, bold }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, bold && { fontWeight: '700', color: Colors.ink }]}>
        {label}
      </Text>
      <Text style={[styles.summaryValue, bold && { fontWeight: '700' }]}>{value}</Text>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.paper,
  },
  errorText: {
    fontSize: 15,
    color: Colors.muted,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: 60,
  },
  // Header
  headerBlock: {
    paddingBottom: Spacing.lg,
  },
  shopName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.3,
    marginBottom: Spacing.xs,
  },
  headerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.md,
  },
  metaText: {
    fontSize: 13,
    color: Colors.muted,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
    marginVertical: Spacing.lg,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginBottom: Spacing.md,
  },
  card: {
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    backgroundColor: Colors.paper,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.muted,
    flex: 1,
  },
  summaryValue: {
    fontSize: 14,
    color: Colors.ink,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    marginTop: Spacing.xs,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.ink,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  pendingNote: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-start',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
  },
  pendingNoteText: {
    fontSize: 12,
    color: Colors.muted,
    lineHeight: 17,
    flex: 1,
  },
  orderId: {
    marginTop: Spacing.xl,
    textAlign: 'center',
    fontSize: 12,
    color: Colors.faint,
  },
});
