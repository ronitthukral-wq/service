import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius } from '../constants/theme';

/**
 * The full order lifecycle state machine, in order.
 * The "AT THE SHOP" divider is injected between index 3 (at_shop) and 4 (in_progress).
 */
const STEPS = [
  {
    key: 'placed',
    label: 'Order Placed',
    sublabel: 'We\'ve received your order',
    icon: 'receipt-outline',
  },
  {
    key: 'accepted',
    label: 'Shop Accepted',
    sublabel: 'The shop confirmed your order',
    icon: 'checkmark-circle-outline',
  },
  {
    key: 'rider_assigned',
    label: 'Rider On the Way',
    sublabel: 'A rider is heading to your door',
    icon: 'bicycle-outline',
  },
  {
    key: 'picked_up_from_customer',
    label: 'Picked Up from You',
    sublabel: 'Your clothes are on the way to the shop',
    icon: 'bag-handle-outline',
  },
  // ── AT THE SHOP divider ────────────────────────────────────────────────────
  {
    key: 'at_shop',
    label: 'Arrived at Shop',
    sublabel: 'Your order is at the laundry',
    icon: 'storefront-outline',
  },
  {
    key: 'in_progress',
    label: 'Being Cleaned',
    sublabel: 'Your clothes are being washed / dry cleaned',
    icon: 'water-outline',
  },
  {
    key: 'ready_for_pickup',
    label: 'Ready for Return',
    sublabel: 'Clean and packed — awaiting pickup',
    icon: 'cube-outline',
  },
  // ── RETURN LEG ─────────────────────────────────────────────────────────────
  {
    key: 'rider_assigned_return',
    label: 'Rider Assigned',
    sublabel: 'A rider is picking up from the shop',
    icon: 'bicycle-outline',
  },
  {
    key: 'out_for_delivery',
    label: 'Out for Delivery',
    sublabel: 'Your clothes are on the way back',
    icon: 'navigate-outline',
  },
  {
    key: 'delivered',
    label: 'Delivered',
    sublabel: 'Enjoy your clean clothes!',
    icon: 'home-outline',
  },
];

// Index after which we insert the "AT THE SHOP" divider (after at_shop = index 4)
const DIVIDER_AFTER_INDEX = 4;

// Which statuses map to the cancelled terminal state
const CANCELLED_STATUS = 'cancelled';

function getStepState(stepKey, currentStatus) {
  const currentIdx = STEPS.findIndex((s) => s.key === currentStatus);
  const stepIdx = STEPS.findIndex((s) => s.key === stepKey);
  if (currentStatus === CANCELLED_STATUS) return 'future';
  if (stepIdx < currentIdx) return 'done';
  if (stepIdx === currentIdx) return 'current';
  return 'future';
}

function StepDot({ state }) {
  if (state === 'done') {
    return (
      <View style={[styles.dot, styles.dotDone]}>
        <Ionicons name="checkmark" size={12} color={Colors.white} />
      </View>
    );
  }
  if (state === 'current') {
    return <View style={[styles.dot, styles.dotCurrent]} />;
  }
  return <View style={[styles.dot, styles.dotFuture]} />;
}

export default function OrderTracker({ status }) {
  if (status === CANCELLED_STATUS) {
    return (
      <View style={styles.cancelledBox}>
        <Ionicons name="close-circle-outline" size={28} color={Colors.danger} />
        <Text style={styles.cancelledText}>This order was cancelled.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {STEPS.map((step, idx) => {
        const state = getStepState(step.key, status);
        const isLast = idx === STEPS.length - 1;
        const showDivider = idx === DIVIDER_AFTER_INDEX;

        return (
          <React.Fragment key={step.key}>
            {/* "AT THE SHOP" divider — inserted after arrived-at-shop */}
            {showDivider && (
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerLabel}>AT THE SHOP</Text>
                <View style={styles.dividerLine} />
              </View>
            )}

            <View style={styles.stepRow}>
              {/* Left: dot + connector line */}
              <View style={styles.leftCol}>
                <StepDot state={state} />
                {!isLast && (
                  <View
                    style={[
                      styles.connector,
                      state === 'done' ? styles.connectorDone : styles.connectorFuture,
                    ]}
                  />
                )}
              </View>

              {/* Right: text */}
              <View style={styles.content}>
                <Text
                  style={[
                    styles.stepLabel,
                    state === 'current' && styles.stepLabelCurrent,
                    state === 'future' && styles.stepLabelFuture,
                  ]}
                >
                  {step.label}
                </Text>
                {state === 'current' && (
                  <Text style={styles.sublabel}>{step.sublabel}</Text>
                )}
              </View>
            </View>
          </React.Fragment>
        );
      })}
    </View>
  );
}

const DOT_SIZE = 20;
const CONNECTOR_WIDTH = 2;

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  leftCol: {
    width: DOT_SIZE + Spacing.lg,
    alignItems: 'center',
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: {
    backgroundColor: Colors.ink,
  },
  dotCurrent: {
    backgroundColor: Colors.success,
    borderWidth: 3,
    borderColor: '#E8F5EE',
  },
  dotFuture: {
    backgroundColor: Colors.paper,
    borderWidth: 1.5,
    borderColor: Colors.line,
  },
  connector: {
    width: CONNECTOR_WIDTH,
    flex: 1,
    minHeight: 28,
    marginVertical: 2,
  },
  connectorDone: {
    backgroundColor: Colors.ink,
  },
  connectorFuture: {
    backgroundColor: Colors.line,
  },
  content: {
    flex: 1,
    paddingBottom: Spacing.lg,
    paddingTop: 1,
  },
  stepLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.ink,
  },
  stepLabelCurrent: {
    color: Colors.success,
    fontWeight: '700',
  },
  stepLabelFuture: {
    color: Colors.faint,
    fontWeight: '400',
  },
  sublabel: {
    fontSize: 13,
    color: Colors.muted,
    marginTop: 2,
    lineHeight: 18,
  },
  // "AT THE SHOP" divider
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: DOT_SIZE + Spacing.lg,
    marginBottom: Spacing.md,
    marginTop: -Spacing.sm,
    gap: Spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.line,
  },
  dividerLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.muted,
    textTransform: 'uppercase',
  },
  // Cancelled state
  cancelledBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    backgroundColor: '#FCEAEA',
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: '#F0C5C5',
  },
  cancelledText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.danger,
  },
});
