import React from "react";
import { Link } from "react-router-dom";

export default function Cart({ cart }) {
  return (
    <div className="mini-cart">
      <h3>Carrito</h3>

      {cart.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.title} x {item.qty}
            </li>
          ))}
        </ul>
      )}

      <Link to="/cart" className="btn">Ir al carrito</Link>
    </div>
  );
}
