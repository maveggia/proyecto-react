import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../services/api";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchProductById(id)
      .then((p) => { setProduct(p); setError(null); })
      .catch((e) => setError(e.message || "Error"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="center">Cargando producto...</div>;
  if (error) return <div className="center error">Error: {error}</div>;
  if (!product) return null;

  return (
    <div className="product-detail">
      <div className="detail-left">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="detail-right">
        <h2>{product.title}</h2>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="desc">{product.description}</p>

        <div className="qty-row">
          <button className="icon-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}><FiMinus /></button>
          <span className="qty">{qty}</span>
          <button className="icon-btn" onClick={() => setQty((q) => q + 1)}><FiPlus /></button>
        </div>

        <div className="actions">
          <button className="btn primary" onClick={() => addToCart(product, qty)}>Agregar {qty} al carrito</button>
        </div>
      </div>
    </div>
  );
}
