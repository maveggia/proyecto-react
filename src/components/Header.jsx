import React from "react";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import { FiShoppingCart, FiTrash2 } from "react-icons/fi";

export default function Header({ cart, clearCart }) {
  const totalCount = cart.reduce((s, p) => s + p.qty, 0);
  return (
<header className="header">
  <div className="header-inner container">
    <Link to="/" className="brand">Brook Buenos Aires</Link>
    <NavBar />
    <div className="cart-mini">
      <Link to="/cart" className="cart-link">
        <FiShoppingCart size={20} />
        <span className="cart-count">{totalCount}</span>
      </Link>
    </div>
  </div>
</header>
  );
}
