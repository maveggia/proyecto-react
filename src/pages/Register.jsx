import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [msg, setMsg] = useState("");

  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!username || !password || !repeat) {
      setMsg("Completa todos los campos");
      return;
    }

    if (password !== repeat) {
      setMsg("Las contraseñas no coinciden");
      return;
    }

    const res = await auth.register(username, password);

    if (!res.success) {
      setMsg(res.message || "Error al registrarse");
      return;
    }

    // Registro
    alert(`Bienvenido ${username}!`);
    navigate("/", { replace: true });
  };

  return (
    <div className="login-page container">
      <h2>Crear cuenta</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          Usuario
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Elige un usuario"
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Elige una contraseña"
          />
        </label>

        <label>
          Repetir contraseña
          <input
            type="password"
            value={repeat}
            onChange={(e) => setRepeat(e.target.value)}
            placeholder="Repite la contraseña"
          />
        </label>

        {msg && <p className="error">{msg}</p>}

        <button className="btn primary" type="submit">
          Crear cuenta
        </button>
      </form>
    </div>
  );
}
