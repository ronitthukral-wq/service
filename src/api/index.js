// PressGO — API Layer
//
// ALL data access in this app goes through this file.
// No screen or component should ever import from src/data/mockData.js directly.
//
// ─── SUPABASE STUB ───────────────────────────────────────────────────────────
// When you're ready to go live, initialize Supabase here and replace each
// function's body with a real Supabase query. The function signatures and
// return shapes stay exactly the same, so no screen code needs to change.
//
// import { createClient } from '@supabase/supabase-js';
// const supabase = createClient(
//   'https://<YOUR_PROJECT>.supabase.co',   // ← paste your Project URL
//   '<YOUR_ANON_KEY>',                        // ← paste your anon/public key
// );
// ─────────────────────────────────────────────────────────────────────────────

import {
  MOCK_SHOPS,
  MOCK_SERVICES,
  MOCK_ORDERS,
  MOCK_CUSTOMER,
  MOCK_RIDERS,
  MOCK_TIME_SLOTS,
} from '../data/mockData';

// Simulate async network latency (remove when using real Supabase)
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── Shops ────────────────────────────────────────────────────────────────────

/** Returns all shops (ordered by distance). */
export async function fetchShops() {
  await delay();
  return { data: MOCK_SHOPS, error: null };
}

/** Returns a single shop by ID. */
export async function fetchShopById(id) {
  await delay();
  const shop = MOCK_SHOPS.find((s) => s.id === id) ?? null;
  if (!shop) return { data: null, error: { message: 'Shop not found' } };
  return { data: shop, error: null };
}

/** Returns the rate card items (per-item) or empty array (per-kg) for a shop. */
export async function fetchServicesForShop(shopId) {
  await delay();
  const services = MOCK_SERVICES[shopId] ?? [];
  return { data: services, error: null };
}

// ─── Orders ───────────────────────────────────────────────────────────────────

/** Returns all orders for the current customer. */
export async function fetchOrders() {
  await delay();
  // Sort newest first
  const sorted = [...MOCK_ORDERS].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  return { data: sorted, error: null };
}

/** Returns a single order by ID, including rider details if assigned. */
export async function fetchOrderById(id) {
  await delay();
  const order = MOCK_ORDERS.find((o) => o.id === id) ?? null;
  if (!order) return { data: null, error: { message: 'Order not found' } };

  const rider = order.riderId
    ? MOCK_RIDERS.find((r) => r.id === order.riderId) ?? null
    : null;

  return { data: { ...order, rider }, error: null };
}

/**
 * Creates a new order and appends it to the in-memory mock store.
 * @param {Object} params
 * @param {string} params.shopId
 * @param {string} params.shopName
 * @param {string} params.pricingModel - 'per_item' | 'per_kg'
 * @param {Array}  params.items        - array of { name, pricePerItem, qty } for per_item
 * @param {number} params.estimatedWeightKg - for per_kg orders
 * @param {number} params.perKgRate    - for per_kg orders
 * @param {Object} params.pickupSlot   - { label, timeRange }
 * @param {Object} params.pickupAddress
 * @returns {{ data: Order, error: null }}
 */
export async function createOrder({
  shopId,
  shopName,
  pricingModel,
  items = [],
  estimatedWeightKg,
  perKgRate,
  pickupSlot,
  pickupAddress,
}) {
  await delay(500); // slightly longer for "network" feel

  const estimatedTotal =
    pricingModel === 'per_item'
      ? items.reduce((sum, i) => sum + i.pricePerItem * i.qty, 0)
      : Math.round(estimatedWeightKg * perKgRate);

  const newOrder = {
    id: `order_${Date.now()}`,
    shopId,
    shopName,
    status: 'placed',
    pricingModel,
    pickupSlot,
    pickupAddress,
    estimatedTotal,
    estimatedWeightKg: pricingModel === 'per_kg' ? estimatedWeightKg : undefined,
    finalTotal: pricingModel === 'per_item' ? estimatedTotal : null,
    isPriceFinalized: pricingModel === 'per_item',
    riderId: null,
    items,
    createdAt: new Date().toISOString(),
  };

  // Mutate the in-memory array so the Orders list immediately reflects it
  MOCK_ORDERS.unshift(newOrder);

  return { data: newOrder, error: null };
}

// ─── Customer / Profile ───────────────────────────────────────────────────────

/** Returns the current customer's profile. */
export async function fetchCurrentCustomer() {
  await delay();
  return { data: MOCK_CUSTOMER, error: null };
}

// ─── Time Slots ───────────────────────────────────────────────────────────────

/** Returns available pickup time slots. */
export async function fetchTimeSlots() {
  await delay();
  return { data: MOCK_TIME_SLOTS, error: null };
}
