import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  X,
  Files,
  CalendarDays,
  ChevronRight,
  Trash2,
  Check,
} from "lucide-react";

import type { CastMember, CallSheet } from "../../types";

interface Props {
  member: CastMember | null;
  linkedSheets: CallSheet[];
  onSave: (member: CastMember) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export default function CastMemberForm({
  member,
  linkedSheets,
  onSave,
  onDelete,
  onClose,
}: Props) {
  const navigate = useNavigate();

  const [name, setName] = useState(member?.name ?? "");
  const [character, setCharacter] = useState(member?.character ?? "");
  const [error, setError] = useState("");

  const isEditing = Boolean(member);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !character.trim()) {
      setError("Both actor name and character are required.");
      return;
    }

    setError("");

    onSave({
      id: member?.id ?? crypto.randomUUID(),
      name: name.trim(),
      character: character.trim(),
    });
  };

  const formatDate = (date: string) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight text-[#1C2D40]">
          {isEditing ? "Edit cast member" : "Add cast member"}
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="rounded-lg p-2 text-slate-500 hover:bg-gray-100"
        >
          <X size={22} />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Actor Name */}
        <div className="space-y-2">
          <label
            htmlFor="actorName"
            className="block text-sm font-semibold text-slate-600"
          >
            Actor name
          </label>

          <input
            id="actorName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter actor name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D]"
            required
          />
        </div>

        {/* Character */}
        <div className="space-y-2">
          <label
            htmlFor="character"
            className="block text-sm font-semibold text-slate-600"
          >
            Character
          </label>

          <input
            id="character"
            type="text"
            value={character}
            onChange={(e) => setCharacter(e.target.value)}
            placeholder="Enter character name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D]"
            required
          />
        </div>

        {/* Error */}
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
          >
            <Check size={18} />
            {isEditing ? "Save changes" : "Add member"}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Linked Call Sheets */}
      {member && (
        <>
          <div className="mt-7 border-t border-gray-200 pt-6">
            <div className="mb-4 flex items-center gap-3">
              <Files
                size={23}
                strokeWidth={1.8}
                className="text-[#904F7D]"
              />

              <h3 className="text-xl font-bold text-[#1C2D40]">
                Call sheets
              </h3>
            </div>

            {linkedSheets.length === 0 ? (
              <p className="py-3 text-sm text-slate-500">
                No call sheets assigned.
              </p>
            ) : (
              <div className="divide-y divide-gray-200">
                {linkedSheets.map((sheet) => (
                  <button
                    key={sheet.id}
                    type="button"
                    onClick={() =>
                      navigate("/", {
                        state: { selectedId: sheet.id },
                      })
                    }
                    className="flex w-full items-center gap-4 py-4 text-left transition-colors hover:bg-gray-50"
                  >
                    <CalendarDays
                      size={22}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#904F7D]"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-[#1C2D40]">
                        {sheet.location}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {formatDate(sheet.date)}
                      </p>
                    </div>

                    <ChevronRight
                      size={18}
                      className="text-slate-400"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Delete Member */}
          <div className="mt-6 border-t border-gray-200 pt-5">
            <button
              type="button"
              onClick={() => onDelete(member.id)}
              disabled={linkedSheets.length > 0}
              className="flex items-center gap-3 text-sm font-medium text-red-600 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={18} />
              Remove cast member
            </button>

            {linkedSheets.length > 0 && (
              <p className="mt-3 text-xs text-slate-500">
                Remove this actor from assigned call sheets before
                deleting.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}