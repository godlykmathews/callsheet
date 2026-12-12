import { useState } from "react";
import { Search, ChevronRight, Users } from "lucide-react";

import type { CastMember } from "../../types";

interface Props {
  members: CastMember[];
  selectedId: string | null;
  onSelect: (member: CastMember) => void;
}

export default function CastList({
  members,
  selectedId,
  onSelect,
}: Props) {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();

  const filteredMembers = members.filter(
    (member) =>
      member.name.toLowerCase().includes(query) ||
      member.character.toLowerCase().includes(query)
  );

  const getInitials = (name: string) => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  return (
    <div className="space-y-5">
      {/* Search */}
      <div className="relative">
        <Search
          size={20}
          className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
        />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or character"
          aria-label="Search cast members"
          className="w-full rounded-xl border border-gray-300 bg-white py-3 pr-4 pl-12 text-base outline-none transition-colors focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D]"
        />
      </div>

      {/* Cast Directory */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {/* Column Headings */}
        <div className="grid grid-cols-[1.5fr_1fr_20px] items-center gap-3 border-b border-gray-100 px-5 py-5 text-sm font-semibold text-slate-500">
          <span>Actor</span>
          <span>Character</span>
          <span />
        </div>

        {/* Empty State */}
        {filteredMembers.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-5 py-16 text-center">
            <Users
              size={36}
              strokeWidth={1.5}
              className="text-slate-400"
            />

            <p className="font-semibold text-slate-700">
              {search ? "No matching cast members" : "No cast members yet"}
            </p>

            <p className="text-sm text-slate-500">
              {search
                ? "Try a different name or character."
                : "Add your first cast member to get started."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredMembers.map((member) => {
              const isSelected = selectedId === member.id;

              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => onSelect(member)}
                  aria-pressed={isSelected}
                  className={`grid w-full grid-cols-[1.5fr_1fr_20px] items-center gap-3 border-l-4 px-4 py-5 text-left transition-colors ${
                    isSelected
                      ? "border-[#904F7D] bg-[#F8EFF5]"
                      : "border-transparent hover:bg-gray-50"
                  }`}
                >
                  {/* Actor */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        isSelected
                          ? "bg-[#904F7D] text-white"
                          : "bg-[#F8EFF5] text-[#904F7D]"
                      }`}
                    >
                      {getInitials(member.name)}
                    </div>

                    <span className="truncate font-semibold text-[#1C2D40]">
                      {member.name}
                    </span>
                  </div>

                  {/* Character */}
                  <span className="truncate text-slate-700">
                    {member.character}
                  </span>

                  {/* Arrow */}
                  <ChevronRight
                    size={20}
                    className={
                      isSelected
                        ? "text-[#904F7D]"
                        : "text-slate-400"
                    }
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}