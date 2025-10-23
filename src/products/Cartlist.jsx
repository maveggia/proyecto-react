import React from "react";
import { FiTrash2 } from "react-icons/fi";

export default function CartList({ cart, removeFromCart, updateQty }) {
  return (
    <div className="cart-list">
      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />
          <div className="info">
            <div className="title">{item.title}</div>
            <div className="price">${(item.price * item.qty).toFixed(2)} <small>(${item.price.toFixed(2)} c/u)</small></div>
            <div className="qty-controls">
              <button className="btn-sm" onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button className="btn-sm" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
            </div>
          </div>
          <button className="btn-icon" title="Remover" onClick={() => removeFromCart(item.id)}><FiTrash2 /></button>
        </div>
      ))}
    </div>
  );
}
