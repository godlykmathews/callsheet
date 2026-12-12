import { useState } from "react";
import { Plus, Users } from "lucide-react";

import CastList from "../components/cast/CastList";
import CastMemberForm from "../components/cast/CastMemberForm";

import {
  getCastMembers,
  createCastMember,
  updateCastMember,
  deleteCastMember,
} from "../utils/castStorage";

import { getCallSheets } from "../utils/storage";

import type { CastMember, CallSheet } from "../types";

interface CastPageData {
  members: CastMember[];
  sheets: CallSheet[];
}

export default function CastPage() {
  const [data, setData] = useState<CastPageData | null>(() => {
    try {
      return {
        members: getCastMembers(),
        sheets: getCallSheets(),
      };
    } catch {
      return null;
    }
  });

  const [selectedId, setSelectedId] = useState<string | null>(
    data?.members[0]?.id ?? null
  );

  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState("");

  if (!data) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600"
      >
        Unable to load cast members or call sheets.
      </div>
    );
  }

  const { members, sheets } = data;

  // Selected cast member
  const selectedMember =
    members.find((member) => member.id === selectedId) ?? null;

  // Find assigned call sheets
  const linkedSheets = selectedMember
    ? sheets.filter((sheet) =>
        sheet.cast.some((member) => member.id === selectedMember.id)
      )
    : [];

  // Open add member form
  const handleAdd = () => {
    setSelectedId(null);
    setIsAdding(true);
    setError("");
  };

  // Select existing member
  const handleSelect = (member: CastMember) => {
    setSelectedId(member.id);
    setIsAdding(false);
    setError("");
  };

  // Create or update member
  const handleSave = (member: CastMember) => {
    try {
      if (isAdding) {
        createCastMember(member);
      } else {
        updateCastMember(member);
      }

      setData({
        members: getCastMembers(),
        sheets,
      });

      setSelectedId(member.id);
      setIsAdding(false);
      setError("");
    } catch {
      setError("Unable to save cast member.");
    }
  };

  // Delete member
  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this cast member?"
    );

    if (!confirmed) return;

    try {
      deleteCastMember(id);

      const updatedMembers = getCastMembers();

      setData({
        members: updatedMembers,
        sheets,
      });

      setSelectedId(updatedMembers[0]?.id ?? null);
      setIsAdding(false);
      setError("");
    } catch {
      setError(
        "Unable to remove this member. Check their assigned call sheets."
      );
    }
  };

  // Close form
  const handleClose = () => {
    setSelectedId(null);
    setIsAdding(false);
    setError("");
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
      {/* Left Section */}
      <div className="min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-[#1C2D40]">
            Cast
          </h1>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
          >
            <Plus size={20} />
            Add cast member
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
          >
            {error}
          </div>
        )}

        {/* Cast List */}
        <CastList
          members={members}
          selectedId={selectedId}
          onSelect={handleSelect}
        />
      </div>

      {/* Right Section */}
      <div className="min-w-0 xl:sticky xl:top-8 xl:self-start">
        {isAdding || selectedMember ? (
          <CastMemberForm
            key={selectedMember?.id ?? "new"}
            member={selectedMember}
            linkedSheets={linkedSheets}
            onSave={handleSave}
            onDelete={handleDelete}
            onClose={handleClose}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <Users
              size={36}
              strokeWidth={1.5}
              className="text-slate-400"
            />

            <h2 className="text-lg font-semibold text-[#1C2D40]">
              No cast member selected
            </h2>

            <p className="text-sm text-slate-500">
              Select a cast member to view their details.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}