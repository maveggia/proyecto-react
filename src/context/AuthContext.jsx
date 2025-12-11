import React, { createContext, useContext, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("authUser")) || null;
    } catch {
      return null;
    }
  });

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("registeredUsers")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem("authUser", JSON.stringify(user));
    else localStorage.removeItem("authUser");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // LOGIN
  const login = async (username, password) => {
    if (!username || !password) {
      return { success: false, message: "Usuario y contraseña requeridos" };
    }

    // Admin
    if (username === "admin" && password === "admin") {
      const u = { username: "admin", role: "admin" };
      setUser(u);
      return { success: true, user: u };
    }

    // Buscar usuario registrado
    const found = registeredUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (!found) {
      return { success: false, message: "Credenciales incorrectas" };
    }

    const u = { username: found.username, role: "user" };
    setUser(u);

    return { success: true, user: u };
  };

  // REGISTRO
  const register = async (username, password) => {
    // verificar si ya existe
    if (registeredUsers.some((u) => u.username === username)) {
      return { success: false, message: "Ese usuario ya existe" };
    }

    const newUser = { username, password };
    setRegisteredUsers((prev) => [...prev, newUser]);
    setUser({ username, role: "user" });

    return { success: true, user: newUser };
  };

  // LOGOUT

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, isAuthenticated, isAdmin }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

// Rutas protegidas
export function ProtectedRoute({ children }) {
  const auth = useAuth();
  const location = useLocation();

  if (!auth?.isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

export function AdminRoute({ children }) {
  const auth = useAuth();
  const location = useLocation();

  if (!auth?.isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (!auth?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}
