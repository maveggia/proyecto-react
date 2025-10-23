import React from "react";
import CartList from "../products/CartList";

export default function CartPage({ cart, removeFromCart, updateQty, clearCart }) {
  const total = cart.reduce((s, p) => s + p.qty * p.price, 0);
  return (
    <div className="cart-page container">
      <h2>Tu carrito</h2>
      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          <CartList cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} />
          <div className="cart-summary">
            <strong>Total: ${total.toFixed(2)}</strong>
            <div>
              <button className="btn" onClick={clearCart}>Vaciar carrito</button>
              <button className="btn primary">Finalizar compra</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
