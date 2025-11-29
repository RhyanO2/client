import { ROUTES } from "@/routes/ROUTES";
import { Link } from "react-router-dom";

export default function Home() {
  const homeRoutes = ROUTES.filter((route) => route.showInHome);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Bem-vindo ao Template CRUD</h2>
      <p className="text-gray-600 mb-8">
        Esse é um template base para criar aplicações CRUD com React, Vite,
        Tailwind, shadcn/ui, React Hook Form e Zod.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {homeRoutes.map((route, idx) => (
          <Link
            to={route.path}
            key={idx}
            className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-200 cursor-pointer"
          >
            <div className="mb-3 text-gray-700">{route.Icon}</div>
            <span className="text-lg font-medium text-gray-800">
              {route.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
