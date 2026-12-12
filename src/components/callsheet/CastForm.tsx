import { useState } from "react";

import {
  Plus,
  Trash2,
  Users,
  AlertCircle,
  UserPlus,
  Check,
} from "lucide-react";

import type { Cast, CastMember } from "../../types";

interface Props {
  cast: Cast[];
  castMembers: CastMember[];
  onChange: (cast: Cast[]) => void;
  onCreateMember: (
    name: string,
    character: string
  ) => CastMember;
}

interface NewActorForm {
  index: number;
  name: string;
  character: string;
}

export default function CastForm({
  cast,
  castMembers,
  onChange,
  onCreateMember,
}: Props) {
  const [newActor, setNewActor] = useState<NewActorForm | null>(
    null
  );

  const [error, setError] = useState("");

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

  // Assign actor to a row
  const assignActor = (index: number, actor: CastMember) => {
    const updatedCast = cast.map((member, i) =>
      i === index
        ? {
            id: actor.id,
            name: actor.name,
            character: actor.character,
            callTime: member.callTime,
          }
        : member
    );

    onChange(updatedCast);
  };

  // Select existing actor
  const selectCast = (index: number, id: string) => {
    const selected = castMembers.find(
      (member) => member.id === id
    );

    if (!selected) return;

    assignActor(index, selected);

    if (newActor?.index === index) {
      setNewActor(null);
      setError("");
    }
  };

  // Update individual call time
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

  // Remove cast assignment
  const removeCast = (index: number) => {
    onChange(cast.filter((_, i) => i !== index));

    setNewActor(null);
    setError("");
  };

  // Open inline actor creation form
  const openNewActorForm = (index: number) => {
    const member = cast[index];

    if (!member) return;

    setNewActor({
      index,
      name: member.name,
      character: member.character,
    });

    setError("");
  };

  // Close inline form
  const closeNewActorForm = () => {
    setNewActor(null);
    setError("");
  };

  // Save actor to directory and assign to call sheet
  const handleAddActor = () => {
    if (!newActor) return;

    const { index, name, character } = newActor;

    if (!name.trim() || !character.trim()) {
      setError("Actor name and character are required.");
      return;
    }

    try {
      const createdMember = onCreateMember(
        name.trim(),
        character.trim()
      );

      const alreadyAssigned = cast.some(
        (member, i) =>
          member.id === createdMember.id && i !== index
      );

      if (alreadyAssigned) {
        setError("This actor is already assigned to the call sheet.");
        return;
      }

      assignActor(index, createdMember);

      closeNewActorForm();
    } catch {
      setError("Unable to add actor to the cast directory.");
    }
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
          className="flex items-center gap-2 rounded-lg bg-[#F8EFF5] px-4 py-2 text-sm font-semibold text-[#904F7D] transition-colors hover:bg-[#F3E4EF]"
        >
          <Plus size={18} />
          Add cast
        </button>
      </div>

      {/* Empty State */}
      {cast.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-200 px-5 py-8 text-center">
          <Users
            size={30}
            strokeWidth={1.5}
            className="mx-auto mb-3 text-slate-400"
          />

          <p className="text-sm text-slate-500">
            No cast members assigned.
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Select an existing actor or add a new one.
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

        const isAddingActor = newActor?.index === index;

        return (
          <div
            key={`${member.id || "new"}-${index}`}
            className="space-y-3 border-b border-gray-100 pb-5 last:border-0 last:pb-0"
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
                      ? `${member.name} (Not matched)`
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
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none transition-colors focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D]"
                  required
                />
              </div>

              {/* Remove Button */}
              <button
                type="button"
                aria-label={`Remove ${member.name || "actor"}`}
                onClick={() => removeCast(index)}
                className="flex items-center justify-center gap-2 rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 size={19} />

                <span className="text-sm md:hidden">
                  Remove
                </span>
              </button>
            </div>

            {/* Unmatched Actor / Add New Actor */}
            {!member.id && !isAddingActor && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                {isUnmatched && (
                  <div className="flex items-center gap-2 text-sm text-amber-700">
                    <AlertCircle size={16} />
                    <span>
                      {member.name} was not matched in your cast
                      directory.
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => openNewActorForm(index)}
                  className="flex items-center gap-2 rounded-lg bg-[#F8EFF5] px-3 py-2 text-sm font-semibold text-[#904F7D] transition-colors hover:bg-[#F3E4EF]"
                >
                  <UserPlus size={17} />
                  {isUnmatched
                    ? "Add to cast"
                    : "Add new actor"}
                </button>
              </div>
            )}

            {/* Inline Actor Creation */}
            {newActor && isAddingActor && (
              <div
                className="space-y-4 rounded-xl border border-[#E8CFE1] bg-[#F8EFF5] p-5"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddActor();
                  }

                  if (e.key === "Escape") {
                    closeNewActorForm();
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <UserPlus
                    size={20}
                    className="text-[#904F7D]"
                  />

                  <h3 className="font-semibold text-[#1C2D40]">
                    Add to cast directory
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Actor Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor={`newActorName-${index}`}
                      className="block text-sm font-medium text-slate-600"
                    >
                      Actor name
                    </label>

                    <input
                      id={`newActorName-${index}`}
                      type="text"
                      value={newActor.name}
                      placeholder="Enter actor name"
                      onChange={(e) => {
                        setNewActor({
                          ...newActor,
                          name: e.target.value,
                        });

                        setError("");
                      }}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D]"
                    />
                  </div>

                  {/* Character Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor={`newCharacter-${index}`}
                      className="block text-sm font-medium text-slate-600"
                    >
                      Character
                    </label>

                    <input
                      id={`newCharacter-${index}`}
                      type="text"
                      value={newActor.character}
                      placeholder="Enter character name"
                      onChange={(e) => {
                        setNewActor({
                          ...newActor,
                          character: e.target.value,
                        });

                        setError("");
                      }}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D]"
                    />
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-red-600"
                  >
                    {error}
                  </p>
                )}

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAddActor}
                    className="flex items-center gap-2 rounded-lg bg-[#904F7D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
                  >
                    <Check size={17} />
                    Save and assign
                  </button>

                  <button
                    type="button"
                    onClick={closeNewActorForm}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}