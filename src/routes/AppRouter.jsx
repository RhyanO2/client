import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "@/components/layout/Layout";
import AuthPage from "@/pages/AuthPage"; // página de login/cadastro
import { ROUTES } from "./ROUTES";

// Rota privada: só acessível se o usuário estiver logado
function PrivateRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

// Rota pública: redireciona se o usuário já estiver logado
function PublicRoute({ children }) {
  const { user } = useAuth();
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function AppRouter() {
  return (
    <Routes>
      {/* Página de login/cadastro */}
      <Route
        path="/auth"
        element={
          <PublicRoute>
            <AuthPage />
          </PublicRoute>
        }
      />

      {/* Rotas privadas (Layout + menu) */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        {ROUTES.map((route, idx) =>
          "isMenuLink" in route ? (
            route.children.map((child, i) => (
              <Route key={i} path={child.path} element={child.Component} />
            ))
          ) : (
            <Route key={idx} path={route.path} element={route.Component} />
          )
        )}
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
