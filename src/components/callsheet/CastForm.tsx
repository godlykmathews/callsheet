import { Plus, Trash2, Users, AlertCircle } from "lucide-react";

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
  // Check whether more actors are available
  const availableActors = castMembers.filter(
    (actor) => !cast.some((member) => member.id === actor.id)
  );

  // Add empty cast row
  const addCast = () => {
    const newCast: Cast = {
      id: "",
      name: "",
      character: "",
      callTime: "",
    };

    onChange([...cast, newCast]);
  };

  // Select actor from cast directory
  const selectCast = (index: number, id: string) => {
    const selected = castMembers.find(
      (member) => member.id === id
    );

    if (!selected) return;

    const updatedCast = cast.map((member, i) =>
      i === index
        ? {
            id: selected.id,
            name: selected.name,
            character: selected.character,
            callTime: member.callTime,
          }
        : member
    );

    onChange(updatedCast);
  };

  // Update individual reporting time
  const updateCallTime = (index: number, time: string) => {
    const updatedCast = cast.map((member, i) =>
      i === index
        ? {
            ...member,
            callTime: time,
          }
        : member
    );

    onChange(updatedCast);
  };

  // Remove actor from the current call sheet
  const removeCast = (index: number) => {
    onChange(cast.filter((_, i) => i !== index));
  };

  return (
    <section className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Users
            size={25}
            strokeWidth={1.8}
            className="text-[#904F7D]"
          />

          <h2 className="text-xl font-bold text-[#1C2D40]">
            Cast calls
          </h2>
        </div>

        <button
          type="button"
          onClick={addCast}
          disabled={
            availableActors.length === 0 ||
            cast.length >= castMembers.length
          }
          className="flex items-center gap-2 rounded-lg bg-[#F8EFF5] px-4 py-2 text-sm font-semibold text-[#904F7D] transition-colors hover:bg-[#F3E4EF] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={18} />
          Add cast
        </button>
      </div>

      {/* Empty Cast Directory */}
      {castMembers.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-center">
          <Users
            size={32}
            strokeWidth={1.5}
            className="mx-auto mb-3 text-slate-400"
          />

          <p className="font-medium text-slate-700">
            Your cast directory is empty
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Add actors from the Cast page before assigning them
            to a call sheet.
          </p>
        </div>
      )}

      {/* No Cast Assigned */}
      {cast.length === 0 && castMembers.length > 0 && (
        <div className="rounded-xl border border-dashed border-gray-200 px-5 py-8 text-center">
          <p className="text-sm text-slate-500">
            No cast members assigned.
          </p>
        </div>
      )}

      {/* Column Headings */}
      {cast.length > 0 && (
        <div className="hidden grid-cols-[2fr_1.5fr_1fr_40px] gap-4 border-b border-gray-200 pb-3 text-sm font-semibold text-slate-600 md:grid">
          <span>Actor</span>
          <span>Character</span>
          <span>Call time</span>
          <span />
        </div>
      )}

      {/* Cast Rows */}
      {cast.map((member, index) => {
        const isUnmatched = !member.id && Boolean(member.name);

        return (
          <div
            key={`${member.id || "unmatched"}-${index}`}
            className="space-y-2 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
          >
            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[2fr_1.5fr_1fr_40px]">
              {/* Actor Dropdown */}
              <div className="min-w-0">
                <label
                  htmlFor={`actor-${index}`}
                  className="mb-1 block text-sm font-medium text-slate-600 md:hidden"
                >
                  Actor
                </label>

                <select
                  id={`actor-${index}`}
                  value={member.id}
                  aria-label="Select actor"
                  onChange={(e) =>
                    selectCast(index, e.target.value)
                  }
                  className={`w-full rounded-lg border px-3 py-3 outline-none transition-colors focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D] ${
                    isUnmatched
                      ? "border-amber-400 bg-amber-50 text-amber-800"
                      : "border-gray-300 bg-white text-[#1C2D40]"
                  }`}
                  required
                >
                  <option value="" disabled>
                    {member.name
                      ? `${member.name} (Select matching actor)`
                      : "Select actor"}
                  </option>

                  {castMembers.map((actor) => (
                    <option
                      key={actor.id}
                      value={actor.id}
                      disabled={cast.some(
                        (item, i) =>
                          item.id === actor.id && i !== index
                      )}
                    >
                      {member.id === actor.id
                        ? member.name
                        : actor.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Character */}
              <div className="min-w-0">
                <label
                  htmlFor={`character-${index}`}
                  className="mb-1 block text-sm font-medium text-slate-600 md:hidden"
                >
                  Character
                </label>

                <input
                  id={`character-${index}`}
                  type="text"
                  aria-label="Character"
                  value={member.character}
                  placeholder="Character"
                  readOnly
                  className="w-full cursor-default rounded-lg border border-gray-200 bg-gray-100 px-3 py-3 text-slate-600 outline-none"
                />
              </div>

              {/* Call Time */}
              <div className="min-w-0">
                <label
                  htmlFor={`callTime-${index}`}
                  className="mb-1 block text-sm font-medium text-slate-600 md:hidden"
                >
                  Call time
                </label>

                <input
                  id={`callTime-${index}`}
                  type="time"
                  aria-label="Call time"
                  value={member.callTime}
                  onChange={(e) =>
                    updateCallTime(index, e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-[#1C2D40] outline-none transition-colors focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D]"
                  required
                />
              </div>

              {/* Remove Cast Member */}
              <button
                type="button"
                aria-label={`Remove ${member.name || "cast member"}`}
                onClick={() => removeCast(index)}
                className="flex items-center justify-center gap-2 rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 size={19} />

                <span className="text-sm md:hidden">
                  Remove
                </span>
              </button>
            </div>

            {/* Unmatched AI Actor Warning */}
            {isUnmatched && (
              <div className="flex items-start gap-2 text-xs text-amber-700">
                <AlertCircle size={15} className="shrink-0" />

                <span>
                  Could not match "{member.name}" with your cast
                  directory. Select the correct actor or remove this
                  entry.
                </span>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}