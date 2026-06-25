import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { fetchShopById, fetchServicesForShop } from '../../src/api';
import { useCart } from '../../src/context/CartContext';
import ItemStepper from '../../src/components/ItemStepper';
import WeightSelector from '../../src/components/WeightSelector';
import StickyCartBar from '../../src/components/StickyCartBar';
import { Colors, Spacing, Radius } from '../../src/constants/theme';

export default function ShopDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();
  const { initShop, clearCart } = useCart();

  const [shop, setShop] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchShopById(id), fetchServicesForShop(id)]).then(
      ([shopRes, svcRes]) => {
        const s = shopRes.data;
        setShop(s);
        setServices(svcRes.data ?? []);
        if (s) {
          navigation.setOptions({ headerTitle: s.name });
          initShop(s);
        }
        setLoading(false);
      }
    );
    return () => clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleContinue = useCallback(() => {
    router.push('/checkout');
  }, [router]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="small" color={Colors.ink} />
      </View>
    );
  }

  if (!shop) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Shop not found.</Text>
      </View>
    );
  }

  const isClosed = !shop.isOpen;
  const isPerItem = shop.pricingModel === 'per_item';

  // Group services by category for per-item shops
  const categories = isPerItem
    ? [...new Set(services.map((s) => s.category))]
    : [];

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: isClosed ? Spacing.xxl : 120 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Shop header */}
        <View style={styles.header}>
          <View style={styles.meta}>
            <View style={styles.metaRow}>
              <Ionicons name="star" size={13} color={Colors.ink} />
              <Text style={styles.metaText}>{shop.rating}</Text>
              <Text style={styles.metaDot}>·</Text>
              <Text style={styles.metaText}>{shop.reviewCount} reviews</Text>
              <Text style={styles.metaDot}>·</Text>
              <Text style={styles.metaText}>{shop.distanceKm} km away</Text>
            </View>
            <View style={styles.metaRow}>
              <Ionicons name="time-outline" size={13} color={Colors.muted} />
              <Text style={styles.metaMuted}>{shop.turnaroundLabel}</Text>
              <Text style={styles.metaDot}>·</Text>
              <Text style={styles.metaMuted}>{shop.openHours}</Text>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.tagRow}>
            {shop.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Closed banner */}
        {isClosed && (
          <View style={styles.closedBanner}>
            <Ionicons name="time-outline" size={18} color={Colors.muted} />
            <View>
              <Text style={styles.closedTitle}>Currently Closed</Text>
              <Text style={styles.closedSub}>{shop.closedReason ?? 'Check back later'}</Text>
            </View>
          </View>
        )}

        {/* Per-item: rate card grouped by category */}
        {isPerItem && !isClosed && (
          <View>
            {categories.map((cat) => (
              <View key={cat} style={styles.categoryBlock}>
                <Text style={styles.categoryLabel}>{cat.toUpperCase()}</Text>
                {services
                  .filter((s) => s.category === cat)
                  .map((service) => (
                    <ItemStepper key={service.id} service={service} />
                  ))}
              </View>
            ))}
          </View>
        )}

        {/* Per-kg: weight selector */}
        {!isPerItem && !isClosed && (
          <WeightSelector perKgRate={shop.perKgRate} />
        )}

        {/* Ordering disabled message for closed shop */}
        {isClosed && (
          <View style={styles.disabledBox}>
            <Text style={styles.disabledText}>
              Ordering is disabled while the shop is closed. Come back during opening hours.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Sticky cart bar (hidden when closed) */}
      {!isClosed && <StickyCartBar onContinue={handleContinue} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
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
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  header: {
    paddingBottom: Spacing.lg,
  },
  meta: {
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 13,
    color: Colors.ink,
    fontWeight: '500',
  },
  metaMuted: {
    fontSize: 13,
    color: Colors.muted,
  },
  metaDot: {
    fontSize: 13,
    color: Colors.faint,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  tag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.muted,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
    marginBottom: Spacing.lg,
  },
  closedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
    marginBottom: Spacing.lg,
  },
  closedTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.ink,
    marginBottom: 2,
  },
  closedSub: {
    fontSize: 13,
    color: Colors.muted,
  },
  categoryBlock: {
    marginBottom: Spacing.xl,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  disabledBox: {
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  disabledText: {
    fontSize: 14,
    color: Colors.muted,
    lineHeight: 20,
    textAlign: 'center',
  },
});
