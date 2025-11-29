import { Menu, Moon, Sun } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { FiUser, FiLogOut, FiSettings } from "react-icons/fi";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";

export default function Header({ onMenuClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="flex justify-between items-center border-x-indigo-50 p-4 shadow-md">
      <div className="flex items-center gap-4">
        <button
          className="md:hidden p-2 hover:bg-background-500 rounded"
          onClick={onMenuClick}
        >
          <Menu className="h-6 w-6" />
        </button>

        <h1 className="hidden md:block text-base sm:text-lg md:text-xl lg:text-2xl font-semibold">
          Painel Administrativo
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden md:block">
          <DarkModeToggle />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-2 sm:px-3 py-1 rounded hover:bg-background-500 hover:cursor-pointer hover:text-amber-50 transition text-sm sm:text-base md:text-lg">
              <FiUser className="h-5 w-5 sm:h-4 sm:w-4" />
              <span className="hidden md:inline">
                {user?.name ?? "Visitante"}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel className="text-sm sm:text-base">
              Minha Conta
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-center gap-2 text-sm sm:text-base">
              <FiSettings className="h-4 w-4" /> Configurações
            </DropdownMenuItem>
            {user && (
              <DropdownMenuItem
                className="flex items-center gap-2 text-sm sm:text-base text-red-600 focus:text-red-600"
                onClick={logout}
              >
                <FiLogOut className="h-4 w-4" /> Sair
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export function DarkModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
}
