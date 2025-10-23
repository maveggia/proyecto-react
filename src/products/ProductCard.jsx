import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, addToCart }) {
  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card-img">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="card-body">
        <Link to={`/product/${product.id}`} className="card-title">{product.title}</Link>
        <div className="card-footer">
          <strong>${product.price.toFixed(2)}</strong>
          <button className="btn" onClick={() => addToCart(product, 1)}>Agregar</button>
        </div>
      </div>
    </article>
  );
}
