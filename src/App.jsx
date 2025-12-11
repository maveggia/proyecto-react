import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminPanel from "./pages/AdminPanel";

import { fetchProducts, getLocalProducts } from "./services/api";
import { AuthProvider, ProtectedRoute, useAuth } from "./context/AuthContext";

function AdminOnlyRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.username !== "admin") return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; }
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // =====================
  // CARGAR PRODUCTOS
  // =====================
  const loadProducts = () => {
    const local = getLocalProducts();
    setProducts(local);
  };

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch((err) => setError(err.message || "Error al cargar productos"))
      .finally(() => setLoading(false));
  }, []);

  // =====================
  // REFRESCAR SIN F5
  // =====================
  const refreshProducts = () => {
    const updated = getLocalProducts();
    setProducts(updated);
  };

  // =====================
  // CARRITO
  // =====================
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + quantity } : p
        );
      }
      return [...prev, { ...product, qty: quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateQty = (productId, qty) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, qty: Math.max(1, qty) } : p
      )
    );
  };

  const clearCart = () => setCart([]);

  return (
    <AuthProvider>
      <Layout cart={cart} clearCart={clearCart}>
        <Routes>

          <Route
            path="/"
            element={
              <Home
                products={products}
                loading={loading}
                error={error}
                addToCart={addToCart}
                cart={cart}
              />
            }
          />

          <Route
            path="/product/:id"
            element={<ProductDetail addToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage
                  cart={cart}
                  removeFromCart={removeFromCart}
                  updateQty={updateQty}
                  clearCart={clearCart}
                />
              </ProtectedRoute>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* 🔥 RUTA ADMIN con refreshProducts */}
          <Route
            path="/admin"
            element={
              <AdminOnlyRoute>
                <AdminPanel refreshProducts={refreshProducts} />
              </AdminOnlyRoute>
            }
          />

        </Routes>
      </Layout>
    </AuthProvider>
  );
}
