import { useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, FileQuestion } from "lucide-react";

import ShootDetails from "../components/callsheet/ShootDetails";
import SceneForm from "../components/callsheet/SceneForm";
import CastForm from "../components/callsheet/CastForm";

import {
  createCallSheet,
  getCallSheetById,
  updateCallSheet,
} from "../utils/storage";

import { getCastMembers } from "../utils/castStorage";

import type { CallSheet, CastMember } from "../types";

// Initial empty call sheet
const initialData: CallSheet = {
  id: "",
  date: "",
  location: "",
  generalCallTime: "",
  scenes: [],
  cast: [],
};

export default function CallSheetEditorPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);

  // Load existing call sheet or initialise an empty form
  const [data, setData] = useState<CallSheet | null>(() => {
    if (!id) return initialData;

    try {
      return getCallSheetById(id) ?? null;
    } catch {
      return null;
    }
  });

  // Load cast directory from localStorage
  const [castMembers] = useState<CastMember[] | null>(() => {
    try {
      return getCastMembers();
    } catch {
      return null;
    }
  });

  const [error, setError] = useState("");

  // Handle invalid call sheet ID or storage failure
  if (!data || !castMembers) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <div className="rounded-full bg-[#F8EFF5] p-5">
          <FileQuestion
            size={40}
            strokeWidth={1.5}
            className="text-[#904F7D]"
          />
        </div>

        <h1 className="text-2xl font-bold text-[#1C2D40]">
          Unable to load data
        </h1>

        <p className="text-sm text-slate-500">
          {!castMembers
            ? "The cast directory could not be loaded."
            : "This call sheet could not be found or loaded."}
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
        >
          <ArrowLeft size={18} />
          Back to call sheets
        </button>
      </div>
    );
  }

  // Update form data
  const updateData = (updates: Partial<CallSheet>) => {
    setData((prev) =>
      prev ? { ...prev, ...updates } : prev
    );

    setError("");
  };

  // Save new or existing call sheet
  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate shoot details
    if (!data.date || !data.location.trim() || !data.generalCallTime) {
      setError("Please complete all shoot details.");
      return;
    }

    // Validate scenes
    const invalidScene = data.scenes.some(
      (scene) =>
        !scene.sceneNumber.trim() ||
        !scene.description.trim() ||
        !scene.time
    );

    if (invalidScene) {
      setError("Please complete all scene details.");
      return;
    }

    // Validate cast members
    const invalidCast = data.cast.some(
      (member) => !member.id || !member.callTime
    );

    if (invalidCast) {
      setError("Please select an actor and enter their call time.");
      return;
    }

    // Prevent duplicate cast assignments
    const castIds = data.cast.map((member) => member.id);

    if (new Set(castIds).size !== castIds.length) {
      setError("The same actor cannot be assigned more than once.");
      return;
    }

    // Prepare call sheet data
    const sheet: CallSheet = {
      ...data,
      id: id ?? crypto.randomUUID(),
      location: data.location.trim(),
      scenes: data.scenes.map((scene) => ({
        ...scene,
        sceneNumber: scene.sceneNumber.trim(),
        description: scene.description.trim(),
      })),
    };

    try {
      if (isEditing) {
        updateCallSheet(sheet);
      } else {
        createCallSheet(sheet);
      }

      // Return to dashboard and select the saved sheet
      navigate("/", {
        replace: true,
        state: { selectedId: sheet.id },
      });
    } catch {
      setError("Unable to save the call sheet. Please try again.");
    }
  };

  // Cancel changes
  const handleCancel = () => {
    navigate("/", {
      replace: true,
      state: { selectedId: id },
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Back Button */}
      <button
        type="button"
        onClick={handleCancel}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#904F7D]"
      >
        <ArrowLeft size={18} />
        Back to call sheets
      </button>

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-[#1C2D40]">
          {isEditing ? "Edit call sheet" : "New call sheet"}
        </h1>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
          >
            <Check size={18} />
            {isEditing ? "Save changes" : "Save call sheet"}
          </button>
        </div>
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

      {/* Shoot Details */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <ShootDetails
          data={data}
          onChange={updateData}
        />
      </div>

      {/* Cast Calls */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <CastForm
          cast={data.cast}
          castMembers={castMembers}
          onChange={(cast) => updateData({ cast })}
        />

        {castMembers.length === 0 && (
          <p className="mt-3 text-center text-sm text-slate-500">
            Add cast members from the Cast page before assigning them
            to a call sheet.
          </p>
        )}
      </div>

      {/* Scenes */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <SceneForm
          scenes={data.scenes}
          onChange={(scenes) => updateData({ scenes })}
        />
      </div>
    </form>
  );
}