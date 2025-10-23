import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import { fetchProducts } from "./services/api";

export default function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; }
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProducts()
      .then((data) => {
        if (!mounted) return;
        setProducts(data);
        setError(null);
      })
      .catch((err) => setError(err.message || "Error al cargar productos"))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) => p.id === product.id ? { ...p, qty: p.qty + quantity } : p);
      }
      return [...prev, { ...product, qty: quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateQty = (productId, qty) => {
    setCart((prev) => prev.map((p) => p.id === productId ? { ...p, qty: Math.max(1, qty) } : p));
  };

  const clearCart = () => setCart([]);

  return (
    <Layout cart={cart} clearCart={clearCart}>
      <Routes>
        <Route 
          path="/" 
          element={<Home products={products} loading={loading} error={error} addToCart={addToCart} cart={cart} />} 
        />
        <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} clearCart={clearCart} />} />
      </Routes>
    </Layout>
  );
}
