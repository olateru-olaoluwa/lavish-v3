// ─── PRODUCTS CONTEXT ─────────────────────────────────────────────────
// Manages the product list (seed products + anything a seller publishes)
// and the buyer's favorites list.

import React, { createContext, useContext, useState } from 'react';
import { SEED_PRODUCTS } from '../data/products';

const ProductsContext = createContext();
export const useProducts = () => useContext(ProductsContext);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [favorites, setFavorites] = useState([]);

  // Seller publishes a new product — it appears at the top of the shop
  const addProduct = (p) => {
    const product = { ...p, id: 'sp-' + Date.now(), mine: true, tag: 'New' };
    setProducts((prev) => [product, ...prev]);
    return product;
  };

  // Seller removes one of their products
  const deleteProduct = (id) =>
    setProducts((prev) => prev.filter((item) => item.id !== id));

  // Buyer hearts / unhearts a product
  const toggleFavorite = (id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <ProductsContext.Provider
      value={{ products, favorites, addProduct, deleteProduct, toggleFavorite }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
