# 🛒 Proyecto React – Tienda Online con Panel Admin, Auth y Carrito

Este es un proyecto completo de e-commerce desarrollado en React con autenticación de usuarios, panel de administrador, CRUD de productos, carrito persistente y almacenamiento local.

-------------------

## 🚀 Características Principales

### 👤 Autenticación
- Registro de usuarios
- Login
- Persistencia usando localStorage
- Rutas protegidas
- Usuario administrador:
  - **username:** admin
  - **password:** admin

### 🛒 Tienda
- Listado de productos
- Detalle individual
- Carrito de compras completo:
  - Agregar productos
  - Modificar cantidades
  - Eliminar productos
  - Vaciar carrito
- Carrito guardado en localStorage

### 🔧 Panel de Administrador
Acceso exclusivo para el usuario admin.

Incluye:
- Lista de productos (vista compacta)
- Edición de productos
- Eliminación de productos
- Agregar nuevos productos
- Actualización instantánea sin refrescar (sin F5)
- CRUD usando localStorage como base de datos local

### 📦 API / Datos
- En la primera carga obtiene los productos desde FakeStore API
- Luego quedan almacenados en localStorage
- Todas las modificaciones se hacen sobre los datos locales

-------------------

## 🗂️ Estructura del Proyecto

src/
├─ components/
├─ context/
│ └─ AuthContext.jsx
├─ pages/
│ ├─ Home.jsx
│ ├─ Login.jsx
│ ├─ Register.jsx
│ ├─ AdminPanel.jsx
│ ├─ AdminProducts.jsx
│ ├─ EditProduct.jsx
├─ products/
│ ├─ ProductCard.jsx
│ └─ Cart.jsx
├─ services/
│ └─ api.js
├─ App.jsx
├─ index.jsx
├─ App.css
└─ index.css

-------------------

## 📥 Instalación

1. Clonar el repositorio:
git clone https://github.com/maveggia/proyecto-react.git

2. Entrar al directorio:
cd proyecto-react

3. Instalar dependencias:
npm install

-------------------

## ▶️ Ejecutar la Aplicación

npm run dev
-------------------

Abrir en el navegador:

http://localhost:5173

-------------------

## 👨‍💻 Usuario Administrador

Ruta del panel:
/admin
-------------------
