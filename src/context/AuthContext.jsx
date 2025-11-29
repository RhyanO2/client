// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import api from "@/service/api";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  async function login(email, senha) {
    if (!email || !senha) throw new Error("Email e senha são obrigatórios");
    setLoading(true);
    try {
      const { data } = await api.post("/usuarios/login", {
        email,
        senha,
      });
      setUser(data.usuario);
    } catch (err) {
      if (err.response?.data?.error) {
        throw new Error(err.response.data.error);
      }
      throw new Error("Erro no login");
    } finally {
      setLoading(false);
    }
  }

  async function register(nome, email, senha) {
    if (!nome || !email || !senha)
      throw new Error("Todos os campos são obrigatórios");
    setLoading(true);
    try {
      await api.post("/usuarios", {
        nome,
        email,
        senha,
      });
      setUser({ nome, email });
    } catch (err) {
      if (err.response?.data?.error) {
        throw new Error(err.response.data.error);
      }
      throw new Error("Erro no cadastro");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve estar dentro de AuthProvider");
  return ctx;
}
