import React, { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

/**
 * CartProvider wraps the app and provides cart + active order state.
 * One shop at a time — adding items from a different shop clears the previous cart.
 */
export function CartProvider({ children }) {
  const [cart, setCart] = useState({
    shopId: null,
    shopName: '',
    pricingModel: null, // 'per_item' | 'per_kg'
    perKgRate: 0,
    items: {},          // { [serviceId]: { ...service, qty } } for per_item
    estimatedWeightKg: null, // for per_kg
  });

  // Orders created in this session (so we can navigate to them immediately)
  const [recentOrderId, setRecentOrderId] = useState(null);

  // ── Per-item helpers ──────────────────────────────────────────────────────

  /** Initialise or switch to a new shop (clears cart if different shop). */
  const initShop = useCallback((shop) => {
    setCart((prev) => {
      if (prev.shopId === shop.id) return prev; // already active
      return {
        shopId: shop.id,
        shopName: shop.name,
        pricingModel: shop.pricingModel,
        perKgRate: shop.perKgRate ?? 0,
        items: {},
        estimatedWeightKg: null,
      };
    });
  }, []);

  /** Increment quantity of a per-item service. */
  const incrementItem = useCallback((service) => {
    setCart((prev) => {
      const existing = prev.items[service.id];
      return {
        ...prev,
        items: {
          ...prev.items,
          [service.id]: existing
            ? { ...existing, qty: existing.qty + 1 }
            : { ...service, qty: 1 },
        },
      };
    });
  }, []);

  /** Decrement quantity — removes entry when it hits 0. */
  const decrementItem = useCallback((serviceId) => {
    setCart((prev) => {
      const existing = prev.items[serviceId];
      if (!existing || existing.qty <= 1) {
        const { [serviceId]: _removed, ...rest } = prev.items;
        return { ...prev, items: rest };
      }
      return {
        ...prev,
        items: { ...prev.items, [serviceId]: { ...existing, qty: existing.qty - 1 } },
      };
    });
  }, []);

  // ── Per-kg helper ─────────────────────────────────────────────────────────

  const setWeight = useCallback((kg) => {
    setCart((prev) => ({ ...prev, estimatedWeightKg: kg }));
  }, []);

  // ── Computed values ───────────────────────────────────────────────────────

  const itemsArray = Object.values(cart.items);

  const cartCount =
    cart.pricingModel === 'per_item'
      ? itemsArray.reduce((sum, i) => sum + i.qty, 0)
      : cart.estimatedWeightKg
      ? 1
      : 0;

  const cartTotal =
    cart.pricingModel === 'per_item'
      ? itemsArray.reduce((sum, i) => sum + i.pricePerItem * i.qty, 0)
      : cart.estimatedWeightKg != null
      ? Math.round(cart.estimatedWeightKg * cart.perKgRate)
      : 0;

  const hasCart =
    cart.pricingModel === 'per_item' ? cartCount > 0 : cart.estimatedWeightKg != null;

  // ── Clear ─────────────────────────────────────────────────────────────────

  const clearCart = useCallback(() => {
    setCart({
      shopId: null,
      shopName: '',
      pricingModel: null,
      perKgRate: 0,
      items: {},
      estimatedWeightKg: null,
    });
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        itemsArray,
        cartCount,
        cartTotal,
        hasCart,
        initShop,
        incrementItem,
        decrementItem,
        setWeight,
        clearCart,
        recentOrderId,
        setRecentOrderId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/** Hook to consume cart context — throws if used outside CartProvider. */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
