import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProductById(id).then(setProduct);
  }, [id]);

  if (!isAdmin) return <h2>No autorizado</h2>;
  if (!product) return <p>Cargando...</p>;

  const handleSave = (e) => {
    e.preventDefault();
    alert("Cambios guardados (modo demo, FakeStore no permite editar)");
    navigate("/admin/products");
  };

  return (
    <div className="container">
      <h2>Editar Producto</h2>

      <form className="form" onSubmit={handleSave}>
        <label>
          Nombre
          <input
            type="text"
            value={product.title}
            onChange={(e) =>
              setProduct({ ...product, title: e.target.value })
            }
          />
        </label>

        <label>
          Precio
          <input
            type="number"
            value={product.price}
            onChange={(e) =>
              setProduct({ ...product, price: parseFloat(e.target.value) })
            }
          />
        </label>

        <label>
          Imagen (URL)
          <input
            type="text"
            value={product.image}
            onChange={(e) =>
              setProduct({ ...product, image: e.target.value })
            }
          />
        </label>

        <button className="btn primary" type="submit">
          Guardar cambios
        </button>
      </form>
    </div>
  );
}
