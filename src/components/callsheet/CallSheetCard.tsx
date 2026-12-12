import { useState, useRef, useEffect } from "react";
import {
  Clock,
  Clapperboard,
  Users,
  Ellipsis,
  Copy,
  Trash2,
} from "lucide-react";

import { formatTime } from "../../utils/time";

interface CallSheetSummary {
  id: string;
  date: string;
  location: string;
  generalCallTime: string;
  sceneCount: number;
  castCount: number;
}

interface Props {
  sheet: CallSheetSummary;
  isSelected?: boolean;
  onSelect: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export default function CallSheetCard({
  sheet,
  isSelected,
  onSelect,
  onDuplicate,
  onDelete,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const date = new Date(`${sheet.date}T00:00:00`);

  const month = date.toLocaleDateString("en-IN", {
    month: "short",
  });

  const day = date.getDate();

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <div
      className={`relative flex items-center rounded-2xl border transition-colors ${
        isSelected
          ? "border-[#904F7D] bg-[#F8EFF5]"
          : "border-gray-200 bg-white hover:border-[#904F7D]/50"
      }`}
    >
      {/* Card Content */}
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isSelected}
        className="flex min-w-0 flex-1 items-center gap-3 py-4 pr-1 pl-3 text-left sm:gap-5 sm:p-6"
      >
        {/* Date Block */}
        <div className="flex h-20 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#F3E4EF] text-[#904F7D] sm:w-20">
          <span className="text-sm font-bold uppercase tracking-wide">
            {month}
          </span>

          <span className="text-3xl font-bold">{day}</span>
        </div>

        {/* Divider */}
        <div className="hidden h-16 w-px shrink-0 bg-gray-200 sm:block" />

        {/* Shoot Details */}
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-bold text-[#1C2D40] max-xl:line-clamp-2 max-xl:wrap-anywhere sm:text-xl xl:truncate">
            {sheet.location}
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600 sm:mt-3 sm:gap-x-4 sm:gap-y-2">
            <span className="flex items-center gap-1 max-sm:w-full sm:gap-2">
              <Clock size={17} strokeWidth={1.8} />
              {formatTime(sheet.generalCallTime)}
            </span>

            <span className="hidden sm:inline">•</span>

            <span className="flex items-center gap-1 sm:gap-2">
              <Clapperboard size={17} strokeWidth={1.8} />
              {sheet.sceneCount} {sheet.sceneCount === 1 ? "scene" : "scenes"}
            </span>

            <span className="hidden sm:inline">•</span>

            <span className="flex items-center gap-1 sm:gap-2">
              <Users size={17} strokeWidth={1.8} />
              {sheet.castCount} cast
            </span>
          </div>
        </div>
      </button>

      {/* Three-dot Menu */}
      <div
        ref={menuRef}
        className="relative mr-1 sm:mr-5"
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenuOpen(false);
        }}
      >
        <button
          type="button"
          aria-label="Call sheet options"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2.5 text-slate-600 transition-colors hover:bg-gray-200/60 xl:p-2"
        >
          <Ellipsis size={24} />
        </button>

        {menuOpen && (
          <div className="absolute top-full right-0 z-20 mt-2 w-40 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDuplicate();
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-700 hover:bg-gray-100 xl:py-2.5"
            >
              <Copy size={16} />
              Duplicate
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDelete();
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50 xl:py-2.5"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
