import { NavLink, useLocation } from "react-router-dom";
import { Clapperboard, Files, Users, Sparkles } from "lucide-react";

interface SidebarProps {
  onNavigate?: () => void;
}

const navItems = [
  {
    label: "Call sheets",
    path: "/",
    icon: Files,
  },
  {
    label: "Cast",
    path: "/cast",
    icon: Users,
  },
  {
    label: "AI Helper",
    path: "/ai-helper",
    icon: Sparkles,
  },
];

export default function Sidebar({ onNavigate }: SidebarProps) {
  const { pathname } = useLocation();

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#904F7D] text-white">
          <Clapperboard size={24} />
        </div>

        <span className="text-xl font-bold tracking-tight text-[#1C2D40]">
          Call sheet
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 px-3 py-4">
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onNavigate}
            className={({ isActive }) => {
              const active =
                isActive ||
                (path === "/" && pathname.startsWith("/callsheets/"));

              return `flex items-center gap-4 rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                active
                  ? "bg-[#F8EFF5] text-[#904F7D]"
                  : "text-slate-600 hover:bg-gray-100 hover:text-[#1C2D40]"
              }`;
            }}
          >
            <Icon size={22} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}