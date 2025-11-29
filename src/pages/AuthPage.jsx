// src/pages/AuthPage.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import loginImage from "../assets/mobile.svg";

export default function AuthPage() {
  const { login, register: registerUser, loading, user } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  const { register, handleSubmit, reset } = useForm();

  async function onSubmit(data) {
    setError("");
    try {
      if (isLogin) {
        await login(data.email, data.senha);
      } else {
        await registerUser(data.nome, data.email, data.senha);
      }
      reset();
    } catch (err) {
      setError(err.message);
    }
  }

  if (user)
    return (
      <h1 className="text-center mt-20 text-2xl">
        Bem-vindo, {user.nome || user.email}!
      </h1>
    );

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="hidden md:flex w-1/2 bg-gray-200 items-center justify-center">
        <img
          src={loginImage}
          alt="Login"
          className="object-cover h-full w-full"
        />
      </div>

      <div className="flex flex-1 items-center justify-center bg-gray-100 p-6">
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6">
            {isLogin ? "Login" : "Cadastro"}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {!isLogin && (
              <div className="flex flex-col gap-1">
                <label className="font-medium">Nome</label>
                <input
                  {...register("nome")}
                  type="text"
                  placeholder="Digite seu nome"
                  className="border rounded px-3 py-2 focus:outline-none focus:ring"
                />
              </div>
            )}
            <div className="flex flex-col gap-1">
              <label className="font-medium">Email</label>
              <input
                {...register("email")}
                type="email"
                placeholder="Digite seu email"
                className="border rounded px-3 py-2 focus:outline-none focus:ring"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-medium">Senha</label>
              <input
                {...register("senha")}
                type="password"
                placeholder="Digite sua senha"
                className="border rounded px-3 py-2 focus:outline-none focus:ring"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Carregando..." : isLogin ? "Entrar" : "Cadastrar"}
            </button>
          </form>

          <p className="mt-4 text-sm text-center">
            {isLogin ? "Não tem conta?" : "Já tem conta?"}{" "}
            <button
              className="text-blue-600 underline"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                reset();
              }}
            >
              {isLogin ? "Cadastre-se" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
