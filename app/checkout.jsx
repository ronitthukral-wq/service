import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { fetchTimeSlots, createOrder } from '../src/api';
import { useCart } from '../src/context/CartContext';
import { Colors, Spacing, Radius } from '../src/constants/theme';

const MOCK_ADDRESS = {
  id: 'addr_001',
  label: 'Home',
  line1: '14B, Prestige Lakeside Habitat',
  line2: 'Whitefield, Bengaluru — 560066',
};

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, itemsArray, cartTotal, clearCart } = useCart();
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    fetchTimeSlots().then(({ data }) => {
      setSlots(data ?? []);
    });
  }, []);

  const isPerKg = cart.pricingModel === 'per_kg';

  const handlePlaceOrder = async () => {
    if (!selectedSlot) {
      Alert.alert('Select a pickup slot', 'Please choose a time slot for pickup.');
      return;
    }

    setPlacing(true);
    try {
      const { data: order, error } = await createOrder({
        shopId: cart.shopId,
        shopName: cart.shopName,
        pricingModel: cart.pricingModel,
        items: itemsArray.map((i) => ({
          name: i.name,
          pricePerItem: i.pricePerItem,
          qty: i.qty,
        })),
        estimatedWeightKg: cart.estimatedWeightKg,
        perKgRate: cart.perKgRate,
        pickupSlot: { label: selectedSlot.label, timeRange: selectedSlot.timeRange },
        pickupAddress: MOCK_ADDRESS,
      });

      if (error) throw new Error(error.message);

      clearCart();
      // Navigate to the new order — replace so back doesn't return to checkout
      router.replace(`/order/${order.id}`);
    } catch (err) {
      Alert.alert('Something went wrong', err.message ?? 'Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Pickup address */}
      <SectionHeader title="PICKUP ADDRESS" />
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="location-outline" size={18} color={Colors.ink} />
          <View style={styles.cardText}>
            <Text style={styles.cardLabel}>{MOCK_ADDRESS.label}</Text>
            <Text style={styles.cardBody}>{MOCK_ADDRESS.line1}</Text>
            <Text style={styles.cardCaption}>{MOCK_ADDRESS.line2}</Text>
          </View>
        </View>
      </View>

      {/* Shop + turnaround */}
      <SectionHeader title="ORDER GOING TO" />
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="storefront-outline" size={18} color={Colors.ink} />
          <View style={styles.cardText}>
            <Text style={styles.cardBody}>{cart.shopName}</Text>
            <Text style={styles.cardCaption}>
              {isPerKg ? 'Per kg pricing — final price after weighing' : 'Per item pricing'}
            </Text>
          </View>
        </View>
      </View>

      {/* Time slot picker */}
      <SectionHeader title="PICKUP TIME SLOT" />
      <View style={styles.slotList}>
        {slots.map((slot) => {
          const isSelected = selectedSlot?.id === slot.id;
          return (
            <TouchableOpacity
              key={slot.id}
              style={[styles.slotItem, isSelected && styles.slotItemSelected]}
              onPress={() => setSelectedSlot(slot)}
              activeOpacity={0.7}
              accessibilityLabel={`${slot.label} ${slot.timeRange}`}
              accessibilityState={{ selected: isSelected }}
            >
              <View>
                <Text
                  style={[styles.slotDay, isSelected && styles.slotDaySelected]}
                >
                  {slot.label}
                </Text>
                <Text
                  style={[styles.slotTime, isSelected && styles.slotTimeSelected]}
                >
                  {slot.timeRange}
                </Text>
              </View>
              {isSelected && (
                <Ionicons name="checkmark-circle" size={20} color={Colors.white} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Order summary */}
      <SectionHeader title="ORDER SUMMARY" />
      <View style={styles.card}>
        {isPerKg ? (
          <>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Estimated weight</Text>
              <Text style={styles.summaryValue}>~{cart.estimatedWeightKg} kg</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Rate</Text>
              <Text style={styles.summaryValue}>₹{cart.perKgRate}/kg</Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryTotal]}>
              <Text style={styles.totalLabel}>Estimated Total</Text>
              <Text style={styles.totalValue}>₹{cartTotal}</Text>
            </View>
            <View style={styles.disclaimer}>
              <Ionicons name="information-circle-outline" size={14} color={Colors.muted} />
              <Text style={styles.disclaimerText}>
                Final price is confirmed after the shop weighs your load. You'll be
                notified before the order is processed.
              </Text>
            </View>
          </>
        ) : (
          <>
            {itemsArray.map((item) => (
              <View key={item.id} style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {item.name} × {item.qty}
                </Text>
                <Text style={styles.summaryValue}>
                  ₹{item.pricePerItem * item.qty}
                </Text>
              </View>
            ))}
            <View style={[styles.summaryRow, styles.summaryTotal]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{cartTotal}</Text>
            </View>
          </>
        )}
      </View>

      {/* Payment method note (pay on delivery, no payment screen) */}
      <View style={styles.paymentNote}>
        <Ionicons name="cash-outline" size={16} color={Colors.muted} />
        <Text style={styles.paymentNoteText}>Pay on delivery — no online payment needed.</Text>
      </View>

      {/* Place order button */}
      <TouchableOpacity
        style={[styles.placeBtn, placing && styles.placeBtnDisabled]}
        onPress={handlePlaceOrder}
        disabled={placing}
        activeOpacity={0.85}
        accessibilityLabel="Place order"
      >
        {placing ? (
          <ActivityIndicator size="small" color={Colors.white} />
        ) : (
          <Text style={styles.placeBtnText}>Place Order</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

function SectionHeader({ title }) {
  return <Text style={styles.sectionHeader}>{title}</Text>;
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: 60,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginTop: Spacing.xl,
    marginBottom: Spacing.sm,
  },
  card: {
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    backgroundColor: Colors.paper,
  },
  cardRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  cardText: {
    flex: 1,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  cardBody: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.ink,
    marginBottom: 2,
  },
  cardCaption: {
    fontSize: 13,
    color: Colors.muted,
  },
  // Slot picker
  slotList: {
    gap: Spacing.sm,
  },
  slotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    borderWidth: 1.5,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    backgroundColor: Colors.paper,
  },
  slotItemSelected: {
    backgroundColor: Colors.ink,
    borderColor: Colors.ink,
  },
  slotDay: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.muted,
    marginBottom: 2,
  },
  slotDaySelected: {
    color: 'rgba(255,255,255,0.7)',
  },
  slotTime: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.ink,
  },
  slotTimeSelected: {
    color: Colors.white,
  },
  // Summary
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  summaryTotal: {
    borderBottomWidth: 0,
    paddingTop: Spacing.md,
    marginTop: Spacing.xs,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.ink,
    flex: 1,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.ink,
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
  disclaimer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-start',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
  },
  disclaimerText: {
    fontSize: 12,
    color: Colors.muted,
    lineHeight: 17,
    flex: 1,
  },
  // Payment note
  paymentNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  paymentNoteText: {
    fontSize: 13,
    color: Colors.muted,
  },
  // CTA
  placeBtn: {
    marginTop: Spacing.xxl,
    height: 52,
    backgroundColor: Colors.ink,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeBtnDisabled: {
    opacity: 0.6,
  },
  placeBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.2,
  },
});
