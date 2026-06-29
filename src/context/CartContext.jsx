import React, { createContext, useContext, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("freshbasket_cart", []);
  const [fulfillment, setFulfillment] = useLocalStorage("freshbasket_fulfillment", {
    mode: "pickup", // "pickup" | "delivery"
    // pickup fields
    storeId: null,
    pickupDate: null,
    pickupSlotId: null,
    // delivery fields
    address: "",
    apartment: "",
    city: "",
    zip: "",
    deliveryDate: null,
    deliveryWindowId: null,
  });

  // Cart helpers
  const getItem = useCallback(
    (productId) => cart.find((item) => item.id === productId),
    [cart]
  );

  const addItem = useCallback(
    (product, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            emoji: product.emoji,
            price: product.price,
            unit: product.unit,
            quantity: qty,
          },
        ];
      });
    },
    [setCart]
  );

  const removeItem = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((i) => i.id !== productId));
    },
    [setCart]
  );

  const updateQuantity = useCallback(
    (productId, quantity) => {
      if (quantity <= 0) {
        removeItem(productId);
        return;
      }
      setCart((prev) =>
        prev.map((i) => (i.id === productId ? { ...i, quantity } : i))
      );
    },
    [setCart, removeItem]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryFee = fulfillment.mode === "delivery" ? (subtotal >= 50 ? 0 : 4.99) : 0;
  const tax = subtotal * 0.0875;
  const total = subtotal + deliveryFee + tax;

  const updateFulfillment = useCallback(
    (updates) => {
      setFulfillment((prev) => ({ ...prev, ...updates }));
    },
    [setFulfillment]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        fulfillment,
        updateFulfillment,
        getItem,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        deliveryFee,
        tax,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
