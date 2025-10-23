import React from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children, cart, clearCart }) {
  return (
    <div className="app-root">
      <Header cart={cart} clearCart={clearCart} />
      <main className="container">{children}</main>
      <Footer />
    </div>
  );
}
