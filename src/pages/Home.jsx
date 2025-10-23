import React from "react";
import ProductCard from "../products/ProductCard";
import Cart from "../products/Cart";

export default function Home({ products, loading, error, addToCart, cart }) {
  return (
    <div className="home-grid">
      <section className="products-col">
        <h2>Productos</h2>
        {loading && <p>Cargando productos...</p>}
        {error && <p className="error">Error: {error}</p>}
        <div className="product-list">
          {products.map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      </section>

      <aside className="cart-col">
        <Cart cart={cart} />
      </aside>
    </div>
  );
}
