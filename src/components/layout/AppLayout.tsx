import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X, Clapperboard } from "lucide-react";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F6F8FB] text-[#1C2D40]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-gray-200 bg-white lg:block">
        <Sidebar />
      </aside>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-gray-200 bg-white transition-transform duration-300 lg:hidden ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        inert={!isSidebarOpen}
      >
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setIsSidebarOpen(false)}
          className="absolute top-5 right-4 rounded-lg p-2 hover:bg-gray-100"
        >
          <X size={20} />
        </button>

        <Sidebar onNavigate={() => setIsSidebarOpen(false)} />
      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1 lg:ml-64">
        {/* Mobile Header */}
        <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 lg:hidden">
          <button
            type="button"
            aria-label="Open sidebar"
            aria-expanded={isSidebarOpen}
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-[#904F7D] p-2 text-white">
              <Clapperboard size={20} />
            </div>

            <span className="text-xl font-bold">Call sheet</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}