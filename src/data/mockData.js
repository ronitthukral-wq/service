// PressGO — Mock Data Layer
// This file contains all seed data for the MVP.
// No screen should import from this file directly — always go through src/api/index.js.

// ─── Customer ───────────────────────────────────────────────────────────────
export const MOCK_CUSTOMER = {
  id: 'cust_001',
  name: 'Arjun Mehta',
  phone: '+91 98765 43210',
  email: 'arjun.mehta@gmail.com',
  avatarInitial: 'A',
  addresses: [
    {
      id: 'addr_001',
      label: 'Home',
      line1: '14B, Prestige Lakeside Habitat',
      line2: 'Whitefield, Bengaluru — 560066',
      isDefault: true,
    },
    {
      id: 'addr_002',
      label: 'Work',
      line1: '3rd Floor, Salarpuria Softzone',
      line2: 'Outer Ring Road, Bengaluru — 560103',
      isDefault: false,
    },
  ],
};

// ─── Shops ───────────────────────────────────────────────────────────────────
export const MOCK_SHOPS = [
  {
    id: 'shop_001',
    name: 'Prestige Pressers',
    tags: ['Wash & Fold', 'Iron', 'Dry Clean'],
    rating: 4.7,
    reviewCount: 312,
    distanceKm: 1.2,
    turnaroundHours: 24,
    turnaroundLabel: '24h turnaround',
    pricingModel: 'per_item', // 'per_item' | 'per_kg'
    priceDisplay: 'Per item pricing',
    isOpen: true,
    openHours: '8 AM – 9 PM',
    imageColor: '#0A0A0A', // placeholder for future image
  },
  {
    id: 'shop_002',
    name: 'QuickWash Express',
    tags: ['Wash & Fold', 'Stain Removal'],
    rating: 4.3,
    reviewCount: 189,
    distanceKm: 0.8,
    turnaroundHours: 48,
    turnaroundLabel: '48h turnaround',
    pricingModel: 'per_kg',
    perKgRate: 79,
    priceDisplay: '₹79/kg',
    minKg: 1,
    isOpen: true,
    openHours: '7 AM – 8 PM',
    imageColor: '#0A0A0A',
  },
  {
    id: 'shop_003',
    name: 'Blanc Dry Cleaners',
    tags: ['Dry Clean', 'Premium', 'Suits & Formals'],
    rating: 4.9,
    reviewCount: 87,
    distanceKm: 2.1,
    turnaroundHours: 72,
    turnaroundLabel: '72h turnaround',
    pricingModel: 'per_item',
    priceDisplay: 'Per item pricing',
    isOpen: true,
    openHours: '9 AM – 7 PM',
    imageColor: '#0A0A0A',
  },
  {
    id: 'shop_004',
    name: 'SunDry Laundry Hub',
    tags: ['Wash & Fold', 'Bulk Orders'],
    rating: 4.1,
    reviewCount: 243,
    distanceKm: 3.4,
    turnaroundHours: 48,
    turnaroundLabel: '48h turnaround',
    pricingModel: 'per_kg',
    perKgRate: 59,
    priceDisplay: '₹59/kg',
    minKg: 2,
    isOpen: false, // CLOSED
    openHours: '8 AM – 6 PM',
    closedReason: 'Opens tomorrow at 8 AM',
    imageColor: '#0A0A0A',
  },
];

// ─── Services (per-item rate cards) ──────────────────────────────────────────
// Only per_item shops have a rate card; per_kg shops use the shop's perKgRate.
export const MOCK_SERVICES = {
  shop_001: [
    { id: 'svc_101', category: 'Everyday Wear', name: 'Shirt / T-Shirt', pricePerItem: 49 },
    { id: 'svc_102', category: 'Everyday Wear', name: 'Trousers / Jeans', pricePerItem: 59 },
    { id: 'svc_103', category: 'Everyday Wear', name: 'Shorts', pricePerItem: 39 },
    { id: 'svc_104', category: 'Everyday Wear', name: 'Innerwear / Socks (pair)', pricePerItem: 19 },
    { id: 'svc_105', category: 'Formal Wear', name: 'Formal Shirt', pricePerItem: 59 },
    { id: 'svc_106', category: 'Formal Wear', name: 'Formal Trousers', pricePerItem: 69 },
    { id: 'svc_107', category: 'Ethnic Wear', name: 'Kurta', pricePerItem: 79 },
    { id: 'svc_108', category: 'Ethnic Wear', name: 'Salwar / Churidar', pricePerItem: 69 },
    { id: 'svc_109', category: 'Bed & Bath', name: 'Bedsheet (single)', pricePerItem: 89 },
    { id: 'svc_110', category: 'Bed & Bath', name: 'Bedsheet (double)', pricePerItem: 119 },
    { id: 'svc_111', category: 'Bed & Bath', name: 'Towel', pricePerItem: 49 },
  ],
  shop_003: [
    { id: 'svc_301', category: 'Dry Clean', name: 'Suit (2-piece)', pricePerItem: 499 },
    { id: 'svc_302', category: 'Dry Clean', name: 'Blazer / Coat', pricePerItem: 299 },
    { id: 'svc_303', category: 'Dry Clean', name: 'Formal Shirt', pricePerItem: 149 },
    { id: 'svc_304', category: 'Dry Clean', name: 'Formal Trousers', pricePerItem: 179 },
    { id: 'svc_305', category: 'Dry Clean', name: 'Dress / Gown', pricePerItem: 399 },
    { id: 'svc_306', category: 'Dry Clean', name: 'Saree (plain)', pricePerItem: 249 },
    { id: 'svc_307', category: 'Dry Clean', name: 'Saree (embroidered)', pricePerItem: 399 },
    { id: 'svc_308', category: 'Dry Clean', name: 'Lehenga', pricePerItem: 599 },
    { id: 'svc_309', category: 'Dry Clean', name: 'Woollen Sweater', pricePerItem: 199 },
    { id: 'svc_310', category: 'Dry Clean', name: 'Overcoat / Shawl', pricePerItem: 349 },
  ],
};

// ─── Time slots (used at Checkout) ───────────────────────────────────────────
export const MOCK_TIME_SLOTS = [
  { id: 'slot_1', label: 'Today', timeRange: '4:00 – 6:00 PM', available: true },
  { id: 'slot_2', label: 'Today', timeRange: '6:00 – 8:00 PM', available: true },
  { id: 'slot_3', label: 'Tomorrow', timeRange: '9:00 – 11:00 AM', available: true },
  { id: 'slot_4', label: 'Tomorrow', timeRange: '12:00 – 2:00 PM', available: true },
  { id: 'slot_5', label: 'Tomorrow', timeRange: '4:00 – 6:00 PM', available: true },
  { id: 'slot_6', label: 'Day after', timeRange: '9:00 – 11:00 AM', available: true },
];

// ─── Riders ───────────────────────────────────────────────────────────────────
export const MOCK_RIDERS = [
  { id: 'rider_001', name: 'Ravi Kumar', phone: '+91 91234 56789' },
  { id: 'rider_002', name: 'Suresh Babu', phone: '+91 90876 54321' },
];

// ─── Orders ──────────────────────────────────────────────────────────────────
// Seed orders span multiple lifecycle stages so every part of the UI is
// exercised without a live backend.
//
// Order statuses (full state machine):
//   placed → accepted → rider_assigned → picked_up_from_customer
//   → at_shop → in_progress → ready_for_pickup
//   → rider_assigned_return → out_for_delivery → delivered
//   (cancelled can happen any time before at_shop)

export const MOCK_ORDERS = [
  // Active order — currently at the shop being cleaned
  {
    id: 'order_001',
    shopId: 'shop_001',
    shopName: 'Prestige Pressers',
    status: 'in_progress',
    pricingModel: 'per_item',
    pickupSlot: { label: 'Today', timeRange: '4:00 – 6:00 PM' },
    pickupAddress: MOCK_CUSTOMER.addresses[0],
    estimatedTotal: 196,
    finalTotal: 196,
    isPriceFinalized: true,
    riderId: 'rider_001',
    items: [
      { name: 'Shirt / T-Shirt', pricePerItem: 49, qty: 2 },
      { name: 'Trousers / Jeans', pricePerItem: 59, qty: 1 },
      { name: 'Formal Shirt', pricePerItem: 59, qty: 1 },
    ],
    createdAt: '2026-06-22T06:30:00Z',
  },
  // Active order — placed, awaiting shop acceptance (per-kg, price pending)
  {
    id: 'order_002',
    shopId: 'shop_002',
    shopName: 'QuickWash Express',
    status: 'placed',
    pricingModel: 'per_kg',
    pickupSlot: { label: 'Tomorrow', timeRange: '9:00 – 11:00 AM' },
    pickupAddress: MOCK_CUSTOMER.addresses[0],
    estimatedTotal: 237, // 3kg × ₹79 estimate
    estimatedWeightKg: 3,
    finalTotal: null,
    isPriceFinalized: false,
    riderId: null,
    items: [],
    createdAt: '2026-06-22T09:00:00Z',
  },
  // Past order — delivered (per-item)
  {
    id: 'order_003',
    shopId: 'shop_001',
    shopName: 'Prestige Pressers',
    status: 'delivered',
    pricingModel: 'per_item',
    pickupSlot: { label: 'Yesterday', timeRange: '9:00 – 11:00 AM' },
    pickupAddress: MOCK_CUSTOMER.addresses[0],
    estimatedTotal: 275,
    finalTotal: 275,
    isPriceFinalized: true,
    riderId: 'rider_002',
    items: [
      { name: 'Kurta', pricePerItem: 79, qty: 2 },
      { name: 'Salwar / Churidar', pricePerItem: 69, qty: 1 },
      { name: 'Bedsheet (single)', pricePerItem: 89, qty: 1 },
    ],
    createdAt: '2026-06-20T08:00:00Z',
  },
  // Past order — delivered (per-kg, price finalized)
  {
    id: 'order_004',
    shopId: 'shop_002',
    shopName: 'QuickWash Express',
    status: 'delivered',
    pricingModel: 'per_kg',
    pickupSlot: { label: 'Jun 18', timeRange: '4:00 – 6:00 PM' },
    pickupAddress: MOCK_CUSTOMER.addresses[0],
    estimatedTotal: 316,
    estimatedWeightKg: 4,
    finalTotal: 347, // actual weight was 4.4kg
    actualWeightKg: 4.4,
    isPriceFinalized: true,
    riderId: 'rider_001',
    items: [],
    createdAt: '2026-06-18T10:00:00Z',
  },
];
