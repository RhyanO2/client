import { NavLink } from "react-router-dom";
import { ROUTES } from "../../routes/ROUTES";
import logo from "../../assets/react.svg";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, X } from "lucide-react";

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-xs z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-gray-900 to-gray-700 text-white p-4 transform transition-transform duration-300 
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-8 w-8" />
            <span className="font-bold text-base sm:text-lg md:text-xl lg:text-2xl">
              CrudTemplate
            </span>
          </div>
          <button
            className="md:hidden p-2 hover:bg-background-500 rounded"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-2">
          {ROUTES.map((route, idx) =>
            "isMenuLink" in route ? (
              <Collapsible key={idx} className="mb-4">
                <CollapsibleTrigger className="flex items-center gap-2 w-full text-left font-semibold text-sm sm:text-base md:text-lg">
                  {route.Icon} {route.label}
                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="ml-6 mt-2 space-y-2 font-medium text-sm sm:text-base">
                    {route.children.map((child, i) => (
                      <NavLink
                        key={i}
                        to={child.path}
                        className="block px-2 py-1 rounded hover:bg-background-500"
                        onClick={onClose}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <NavLink
                key={idx}
                to={route.path}
                className="flex items-center gap-2 px-2 py-2 rounded hover:bg-background-500 font-semibold text-sm sm:text-base md:text-lg"
                onClick={onClose}
              >
                {route.Icon}
                {route.label}
              </NavLink>
            )
          )}
        </nav>
      </aside>
    </>
  );
}
