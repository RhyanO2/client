// src/components/layout/Layout.tsx
import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-y-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-col flex-1 overflow-y-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="p-6 flex-1 overflow-y-auto ">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
