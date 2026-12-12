import { Plus, Trash2, Users } from "lucide-react";

import type { Cast, CastMember } from "../../types";

interface Props {
  cast: Cast[];
  castMembers: CastMember[];
  onChange: (cast: Cast[]) => void;
}

export default function CastForm({
  cast,
  castMembers,
  onChange,
}: Props) {
  const addCast = () => {
    const newCast: Cast = {
      id: "",
      name: "",
      character: "",
      callTime: "",
    };

    onChange([...cast, newCast]);
  };

  const selectCast = (index: number, id: string) => {
    const selected = castMembers.find((member) => member.id === id);

    if (!selected) return;

    onChange(
      cast.map((member, i) =>
        i === index
          ? {
              id: selected.id,
              name: selected.name,
              character: selected.character,
              callTime: member.callTime,
            }
          : member
      )
    );
  };

  const updateCallTime = (index: number, time: string) => {
    onChange(
      cast.map((member, i) =>
        i === index ? { ...member, callTime: time } : member
      )
    );
  };

  const removeCast = (index: number) => {
    onChange(cast.filter((_, i) => i !== index));
  };

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Users
            size={25}
            strokeWidth={1.8}
            className="text-[#904F7D]"
          />

          <h2 className="text-xl font-bold">Cast calls</h2>
        </div>

        <button
          type="button"
          onClick={addCast}
          disabled={cast.length >= castMembers.length}
          className="flex items-center gap-2 rounded-lg bg-[#F8EFF5] px-4 py-2 text-sm font-semibold text-[#904F7D] hover:bg-[#F3E4EF] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={18} />
          Add cast
        </button>
      </div>

      {/* Empty State */}
      {cast.length === 0 && (
        <p className="py-4 text-center text-sm text-slate-500">
          No cast members assigned.
        </p>
      )}

      {/* Column Headings */}
      {cast.length > 0 && (
        <div className="hidden grid-cols-[2fr_1.5fr_1fr_40px] gap-4 text-sm font-semibold text-slate-600 md:grid">
          <span>Actor</span>
          <span>Character</span>
          <span>Call time</span>
          <span />
        </div>
      )}

      {/* Cast Rows */}
      {cast.map((member, index) => (
        <div
          key={member.id || `empty-${index}`}
          className="grid grid-cols-1 items-center gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0 md:grid-cols-[2fr_1.5fr_1fr_40px]"
        >
          {/* Actor Dropdown */}
          <div>
            <label className="mb-1 block text-sm font-medium md:hidden">
              Actor
            </label>

            <select
              value={member.id}
              aria-label="Select actor"
              onChange={(e) => selectCast(index, e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#904F7D]"
              required
            >
              <option value="" disabled>
                Select actor
              </option>

              {castMembers.map((actor) => (
                <option
                  key={actor.id}
                  value={actor.id}
                  disabled={cast.some(
                    (item, i) => item.id === actor.id && i !== index
                  )}
                >
                  {actor.name}
                </option>
              ))}
            </select>
          </div>

          {/* Auto-filled Character */}
          <div>
            <label className="mb-1 block text-sm font-medium md:hidden">
              Character
            </label>

            <input
              type="text"
              aria-label="Character"
              value={member.character}
              placeholder="Character"
              readOnly
              className="w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-3 text-slate-600"
            />
          </div>

          {/* Call Time */}
          <div>
            <label className="mb-1 block text-sm font-medium md:hidden">
              Call time
            </label>

            <input
              type="time"
              aria-label="Call time"
              value={member.callTime}
              onChange={(e) => updateCallTime(index, e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-3"
              required
            />
          </div>

          {/* Remove */}
          <button
            type="button"
            aria-label="Remove cast member"
            onClick={() => removeCast(index)}
            className="flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 size={19} />
          </button>
        </div>
      ))}
    </section>
  );
}