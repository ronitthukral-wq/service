import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius } from '../constants/theme';
import { useCart } from '../context/CartContext';

/**
 * ItemStepper — per-item quantity control for Shop Detail.
 * Shows item name + price on the left, and a – / qty / + stepper on the right.
 */
export default function ItemStepper({ service }) {
  const { cart, incrementItem, decrementItem } = useCart();
  const qty = cart.items[service.id]?.qty ?? 0;

  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.price}>₹{service.pricePerItem} / item</Text>
      </View>

      {qty === 0 ? (
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => incrementItem(service)}
          activeOpacity={0.7}
          accessibilityLabel={`Add ${service.name}`}
        >
          <Text style={styles.addBtnText}>ADD</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.stepper}>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => decrementItem(service.id)}
            activeOpacity={0.7}
            accessibilityLabel={`Remove one ${service.name}`}
          >
            <Ionicons name="remove" size={16} color={Colors.ink} />
          </TouchableOpacity>
          <Text style={styles.qty}>{qty}</Text>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => incrementItem(service)}
            activeOpacity={0.7}
            accessibilityLabel={`Add one more ${service.name}`}
          >
            <Ionicons name="add" size={16} color={Colors.ink} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  info: {
    flex: 1,
    marginRight: Spacing.lg,
  },
  name: {
    fontSize: 15,
    fontWeight: '400',
    color: Colors.ink,
    marginBottom: 2,
  },
  price: {
    fontSize: 13,
    color: Colors.muted,
  },
  addBtn: {
    borderWidth: 1.5,
    borderColor: Colors.ink,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
  },
  addBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: 0.5,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.ink,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  stepBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    width: 28,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
    color: Colors.ink,
  },
});
