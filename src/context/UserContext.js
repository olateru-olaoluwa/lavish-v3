// ─── USER CONTEXT ─────────────────────────────────────────────────────
// Holds the logged-in user, their chosen role (buyer/seller) and orders.
// All data is local demo state — no backend needed.

import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);   // { name, email } or null
  const [role, setRole] = useState(null);   // 'buyer' | 'seller' | null
  const [orders, setOrders] = useState([]); // orders placed by the buyer

  // Fake login — accepts any details (demo mode)
  const login = (name, email) =>
    setUser({ name: name.trim(), email: email.trim().toLowerCase() });

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  // Onboarding: user picks Buyer or Seller after logging in
  const chooseRole = (r) => setRole(r);

  // Quick demo switch between the two UIs
  const switchRole = () => setRole((r) => (r === 'buyer' ? 'seller' : 'buyer'));

  // Save an order and return its id
  const placeOrder = (items, total, info) => {
    const id = 'LV-' + String(Date.now()).slice(-6);
    const order = {
      id,
      date: new Date().toLocaleDateString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      items,
      total,
      info,
      status: 'Processing',
    };
    setOrders((prev) => [order, ...prev]);
    return id;
  };

  return (
    <UserContext.Provider
      value={{ user, role, orders, login, logout, chooseRole, switchRole, placeOrder }}
    >
      {children}
    </UserContext.Provider>
  );
}
