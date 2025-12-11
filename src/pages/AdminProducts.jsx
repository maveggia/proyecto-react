import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  if (!isAdmin) return <h2>No tienes permisos.</h2>;

  if (loading) return <p>Cargando...</p>;

  return (
    <div className="container">
      <h2>Panel de administración</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>${p.price.toFixed(2)}</td>
              <td>
                <Link className="btn-sm" to={`/admin/edit/${p.id}`}>
                  Editar
                </Link>
                <button
                  className="btn-sm danger"
                  onClick={() => alert("Eliminar requiere API real")}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
