import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    const res = await auth.login(username, password);

    if (!res.success) {
      setMsg(res.message || "Credenciales inválidas");
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <div className="login-page container">
      <h2>Iniciar sesión</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          Usuario
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingresa tu usuario"
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresa tu contraseña"
          />
        </label>

        {msg && <p className="error">{msg}</p>}

        <button className="btn primary" type="submit">
          Entrar
        </button>

        <p style={{ marginTop: "1rem" }}>
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="link">
            Registrarme
          </Link>
        </p>
      </form>
    </div>
  );
}
