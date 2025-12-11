import React, { useState, useEffect, useRef } from "react";
import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct
} from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function AdminPanel({ refreshProducts }) {
  const { user } = useAuth();

  const topRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    image: "",
    category: "",
  });

  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await fetchProducts();
    setProducts(data);
  };

  // ============================
  // GUARDAR PRODUCTO
  // ============================
  const handleSave = async (e) => {
    e.preventDefault();

    if (editingId) {
      await updateProduct(editingId, {
        ...formData,
        price: Number(formData.price),
      });
      alert("Producto actualizado!");
    } else {
      await addProduct({
        ...formData,
        price: Number(formData.price),
      });
      alert("Producto agregado!");
    }

    setAdding(false);
    setEditingId(null);
    setFormData({ title: "", price: "", image: "", category: "" });

    load();
    refreshProducts(); // 🔥 ACTUALIZA HOME SIN F5
  };

  // ============================
  // ELIMINAR PRODUCTO
  // ============================
  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    await deleteProduct(id);
    load();
    refreshProducts(); // 🔥 ACTUALIZA HOME SIN F5
  };

  // ============================
  // INICIAR EDICIÓN
  // ============================
  const startEditing = (product) => {
    setAdding(false);
    setEditingId(product.id);

    setFormData({
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
    });

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" }); // 🔥 SUBE ARRIBA AUTOMÁTICO
    }, 100);
  };

  // ============================
  // FILTROS
  // ============================
  const filtered = products.filter((p) => {
    return (
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter ? p.category === filter : true)
    );
  });

  return (
    <div className="admin-container" ref={topRef}>
      <h1>Panel de Administrador</h1>
      <p>Usuario: {user.username} (admin)</p>

      {/* BUSCADOR */}
      <input
        type="text"
        className="input"
        placeholder="Buscar producto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CATEGORÍAS */}
      <select
        className="input"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="">Todas las categorías</option>
        <option value="men's clothing">Ropa hombre</option>
        <option value="women's clothing">Ropa mujer</option>
        <option value="jewelery">Joyas</option>
        <option value="electronics">Electrónica</option>
      </select>

      {/* AGREGAR PRODUCTO */}
      <button
        className="btn"
        onClick={() => {
          setEditingId(null);
          setAdding(true);
          setFormData({ title: "", price: "", image: "", category: "" });

          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        + Agregar producto
      </button>

      {/* FORMULARIO PRINCIPAL */}
      {(adding || editingId) && (
        <form className="admin-form" onSubmit={handleSave}>
          <h2>{editingId ? "Editar producto" : "Agregar producto"}</h2>

          <input
            className="input"
            type="text"
            placeholder="Nombre"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />

          <input
            className="input"
            type="number"
            placeholder="Precio"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
          />

          <input
            className="input"
            type="text"
            placeholder="URL de imagen"
            value={formData.image}
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.value })
            }
          />

          <input
            className="input"
            type="text"
            placeholder="Categoría"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          />

          <button className="btn" type="submit">Guardar</button>

          <button
            className="btn btn-light"
            type="button"
            onClick={() => {
              setAdding(false);
              setEditingId(null);
            }}
          >
            Cancelar
          </button>
        </form>
      )}

      {/* LISTADO */}
      <div className="admin-products-list">
        {filtered.map((p) => (
          <div key={p.id} className="admin-product-item">

            <img src={p.image} alt={p.title} />

            <div className="admin-product-info">
              <strong>{p.title}</strong>
              <p>${p.price}</p>
              <small>{p.category}</small>
            </div>

            <div className="admin-product-actions">
              <button
                className="admin-btn-edit"
                onClick={() => startEditing(p)}
              >
                Editar
              </button>

              <button
                className="admin-btn-delete"
                onClick={() => handleDelete(p.id)}
              >
                Eliminar
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
