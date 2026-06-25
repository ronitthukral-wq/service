import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Spacing, Radius } from '../constants/theme';
import { useCart } from '../context/CartContext';

/**
 * StickyCartBar — appears at the bottom of Shop Detail once the cart has items.
 * Shows item count (per_item) or selected weight (per_kg), estimated total,
 * and a "Continue" button that opens Checkout.
 */
export default function StickyCartBar({ onContinue }) {
  const { cart, cartCount, cartTotal, hasCart } = useCart();

  if (!hasCart) return null;

  const isPerKg = cart.pricingModel === 'per_kg';

  const summaryText = isPerKg
    ? `~${cart.estimatedWeightKg} kg selected`
    : `${cartCount} item${cartCount !== 1 ? 's' : ''}`;

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.info}>
          <Text style={styles.summary}>{summaryText}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.total}>₹{cartTotal}</Text>
            {isPerKg && (
              <Text style={styles.estimate}> (est.)</Text>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={onContinue}
          activeOpacity={0.85}
          accessibilityLabel="Continue to checkout"
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.paper,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl + 4, // safe area buffer
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
    marginRight: Spacing.lg,
  },
  summary: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  total: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  estimate: {
    fontSize: 12,
    color: Colors.muted,
  },
  button: {
    backgroundColor: Colors.ink,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md + 2,
    borderRadius: Radius.pill,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.2,
  },
});
