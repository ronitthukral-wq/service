import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { fetchOrders } from '../../src/api';
import StatusBadge from '../../src/components/StatusBadge';
import { Colors, Spacing, Radius } from '../../src/constants/theme';

const TERMINAL_STATUSES = ['delivered', 'cancelled', 'rejected'];

function isActive(order) {
  return !TERMINAL_STATUSES.includes(order.status);
}

function formatPrice(order) {
  if (!order.isPriceFinalized) return 'Price pending';
  const price = order.finalTotal ?? order.estimatedTotal;
  return `₹${price}`;
}

function OrderRow({ order, onPress }) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityLabel={`Order from ${order.shopName}`}
    >
      <View style={styles.rowLeft}>
        <Text style={styles.shopName} numberOfLines={1}>
          {order.shopName}
        </Text>
        <Text style={styles.slotText} numberOfLines={1}>
          {order.pickupSlot.label} · {order.pickupSlot.timeRange}
        </Text>
        <StatusBadge status={order.status} size="sm" />
      </View>
      <View style={styles.rowRight}>
        <Text style={styles.priceText}>{formatPrice(order)}</Text>
        <Ionicons name="chevron-forward" size={16} color={Colors.faint} />
      </View>
    </TouchableOpacity>
  );
}

export default function OrdersScreen() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const { data } = await fetchOrders();
    setOrders(data ?? []);
  }, []);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const activeOrders = orders.filter(isActive);
  const pastOrders = orders.filter((o) => !isActive(o));

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="small" color={Colors.ink} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={[]}
        keyExtractor={() => 'dummy'}
        renderItem={null}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.ink} />
        }
        ListHeaderComponent={
          <View style={styles.container}>
            <Text style={styles.screenTitle}>Orders</Text>

            {/* Active orders */}
            <Text style={styles.sectionLabel}>ACTIVE</Text>
            {activeOrders.length === 0 ? (
              <View style={styles.emptySection}>
                <Text style={styles.emptyText}>No active orders</Text>
              </View>
            ) : (
              <View style={styles.section}>
                {activeOrders.map((order) => (
                  <OrderRow
                    key={order.id}
                    order={order}
                    onPress={() => router.push(`/order/${order.id}`)}
                  />
                ))}
              </View>
            )}

            {/* Past orders */}
            <Text style={[styles.sectionLabel, { marginTop: Spacing.xxl }]}>PAST ORDERS</Text>
            {pastOrders.length === 0 ? (
              <View style={styles.emptySection}>
                <Text style={styles.emptyText}>No past orders yet</Text>
              </View>
            ) : (
              <View style={styles.section}>
                {pastOrders.map((order) => (
                  <OrderRow
                    key={order.id}
                    order={order}
                    onPress={() => router.push(`/order/${order.id}`)}
                  />
                ))}
              </View>
            )}

            {/* Empty state CTA */}
            {orders.length === 0 && (
              <View style={styles.emptyState}>
                <Ionicons name="receipt-outline" size={48} color={Colors.faint} />
                <Text style={styles.emptyStateTitle}>No orders yet</Text>
                <Text style={styles.emptyStateBody}>
                  Place your first order and we'll pick it up at your door.
                </Text>
                <TouchableOpacity
                  style={styles.ctaBtn}
                  onPress={() => router.push('/')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.ctaBtnText}>Find a Shop</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.paper,
  },
  container: {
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
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  section: {
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  emptySection: {
    paddingVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: Colors.faint,
  },
  // Order row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
    backgroundColor: Colors.paper,
  },
  rowLeft: {
    flex: 1,
    gap: 4,
  },
  shopName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.ink,
  },
  slotText: {
    fontSize: 12,
    color: Colors.muted,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginLeft: Spacing.md,
  },
  priceText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ink,
  },
  // Full empty state
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: Spacing.md,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.ink,
  },
  emptyStateBody: {
    fontSize: 14,
    color: Colors.muted,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 260,
  },
  ctaBtn: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.ink,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.pill,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.2,
  },
});
