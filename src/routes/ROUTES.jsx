import Carros from "@/pages/Carros/Carros";
import Movimentacoes from "@/pages/movimentacoes/movimentacoes";
import Home from "@/pages/Home";
import { FaCarSide } from "react-icons/fa";
import { FiHome } from "react-icons/fi";

export const ROUTES = [
  {
    path: "/",
    label: "Home",
    Component: <Home />,
    Icon: <FiHome size={20} />,
  },
  {
    path: "/equipamentos",
    label: "Veículos",
    Component: <Carros />,
    Icon: <FaCarSide size={20} />,
    showInHome: true,
  },
  {
    path: "/movimentacoes",
    label: "Movimentações",
    Component: <Movimentacoes />,
    Icon: <FaCarSide size={20} />,
    showInHome: true,
  },
];
