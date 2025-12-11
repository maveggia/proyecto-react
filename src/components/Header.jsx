import React from "react";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import { FiShoppingCart } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

export default function Header({ cart }) {
  const totalCount = cart.reduce((s, p) => s + p.qty, 0);
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-inner container">
        <Link to="/" className="brand">Brook Buenos Aires</Link>

        <NavBar />

        <div className="header-actions">

          {!isAuthenticated ? (
            <Link to="/login" className="btn">Login</Link>
          ) : (
            <div className="user-box">
              <span className="user-name">Hola, {user.username}</span>

              {/* 🔥 Mostrar panel SOLO si es admin */}
              {user.username === "admin" && (
                <Link to="/admin" className="btn admin-btn">
                  Panel de Administrador
                </Link>
              )}

              <button className="btn" onClick={logout}>Logout</button>
            </div>
          )}

          <div className="cart-mini">
            <Link to="/cart" className="cart-link">
              <FiShoppingCart size={20} />
              <span className="cart-count">{totalCount}</span>
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}
