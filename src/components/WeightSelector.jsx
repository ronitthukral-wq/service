import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Colors, Spacing, Radius } from '../constants/theme';
import { useCart } from '../context/CartContext';

const WEIGHT_OPTIONS = [1, 2, 3, 5, 8];

/**
 * WeightSelector — quick-select chips for per-kg shops.
 * Tapping a chip sets the estimated weight in CartContext.
 */
export default function WeightSelector({ perKgRate }) {
  const { cart, setWeight } = useCart();
  const selected = cart.estimatedWeightKg;

  return (
    <View style={styles.container}>
      <Text style={styles.rateText}>₹{perKgRate} / kg</Text>

      <Text style={styles.explainer}>
        Select an approximate bag weight to get an estimate. The final price is
        confirmed by the shop after weighing — this is not a binding amount.
      </Text>

      <Text style={styles.chipLabel}>APPROXIMATE WEIGHT</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {WEIGHT_OPTIONS.map((kg) => {
          const isSelected = selected === kg;
          return (
            <TouchableOpacity
              key={kg}
              style={[styles.chip, isSelected && styles.chipSelected]}
              onPress={() => setWeight(kg)}
              activeOpacity={0.7}
              accessibilityLabel={`Select ${kg} kg`}
              accessibilityState={{ selected: isSelected }}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                {kg} kg
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {selected != null && (
        <View style={styles.estimateBox}>
          <Text style={styles.estimateLabel}>ESTIMATED TOTAL</Text>
          <Text style={styles.estimateValue}>
            ₹{Math.round(selected * perKgRate)}
          </Text>
          <Text style={styles.estimateNote}>
            Actual price may vary based on exact weight at shop.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: Spacing.lg,
  },
  rateText: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.3,
    marginBottom: Spacing.sm,
  },
  explainer: {
    fontSize: 14,
    color: Colors.muted,
    lineHeight: 20,
    marginBottom: Spacing.xl,
  },
  chipLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
  },
  chipSelected: {
    backgroundColor: Colors.ink,
    borderColor: Colors.ink,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ink,
  },
  chipTextSelected: {
    color: Colors.white,
  },
  estimateBox: {
    marginTop: Spacing.xl,
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  estimateLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginBottom: Spacing.xs,
  },
  estimateValue: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.3,
    marginBottom: Spacing.xs,
  },
  estimateNote: {
    fontSize: 12,
    color: Colors.faint,
    lineHeight: 17,
  },
});
