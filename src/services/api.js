// services/api.js

const BASE = "https://fakestoreapi.com";

// KEY para localStorage
const LS_KEY = "localProducts";

// Carga productos locales o los crea si no existen
export function getLocalProducts() {
  try {
    const data = JSON.parse(localStorage.getItem(LS_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Guarda productos locales
export function saveLocalProducts(products) {
  localStorage.setItem(LS_KEY, JSON.stringify(products));
}

// Primera carga: trae productos SOLO una vez desde la API
export async function fetchProducts() {
  const local = getLocalProducts();

  if (local.length > 0) {
    return local; // usar los locales
  }

  // primer arranque → traer productos desde FakeStore
  const res = await fetch(`${BASE}/products`);
  if (!res.ok) throw new Error("API error: " + res.status);

  const apiProducts = await res.json();

  // Guardar en localStorage
  saveLocalProducts(apiProducts);

  return apiProducts;
}

// Obtener producto por ID
export async function fetchProductById(id) {
  const products = getLocalProducts();
  return products.find((p) => p.id === Number(id));
}

// Agregar producto nuevo
export function addProduct(product) {
  const products = getLocalProducts();

  const newProduct = {
    id: Date.now(), // generar ID único
    ...product,
  };

  products.push(newProduct);
  saveLocalProducts(products);

  return newProduct;
}

// Editar producto
export function updateProduct(id, updates) {
  const products = getLocalProducts();
  const idx = products.findIndex((p) => p.id === id);

  if (idx === -1) return null;

  products[idx] = { ...products[idx], ...updates };
  saveLocalProducts(products);

  return products[idx];
}

// Eliminar producto
export function deleteProduct(id) {
  const products = getLocalProducts();
  const filtered = products.filter((p) => p.id !== id);

  saveLocalProducts(filtered);
}
