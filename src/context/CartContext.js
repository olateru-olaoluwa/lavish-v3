// ─── CART CONTEXT ─────────────────────────────────────────────────────
// The shopping bag: add items, change quantities, remove, totals.

import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // Add a product (or increase its quantity if it's already in the bag)
  const addToCart = (product, qty = 1) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        { id: product.id, name: product.name, price: product.price, image: product.image, qty },
        ...prev,
      ];
    });

  // qty stepper: delta is +1 or -1 (never below 1)
  const changeQty = (id, delta) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
    );

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setItems([]);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, changeQty, removeItem, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  );
}
