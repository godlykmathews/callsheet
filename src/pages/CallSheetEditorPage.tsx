import { useState, type FormEvent } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import {
  ArrowLeft,
  Check,
  FileQuestion,
  Sparkles,
  AlertCircle,
} from "lucide-react";

import ShootDetails from "../components/callsheet/ShootDetails";
import SceneForm from "../components/callsheet/SceneForm";
import CastForm from "../components/callsheet/CastForm";
import { useIsDesktop } from "../hooks/useIsDesktop";

import {
  createCallSheet,
  getCallSheetById,
  updateCallSheet,
} from "../utils/storage";

import {
  getCastMembers,
  createCastMember,
} from "../utils/castStorage";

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
  const location = useLocation();
  const { id } = useParams();
  const isDesktop = useIsDesktop();

  const isEditing = Boolean(id);
  const returnToDetail = isEditing && (!isDesktop || location.state?.fromDetail);

  // Get AI-generated data from navigation state
  const generatedSheet = location.state?.generatedSheet as
    | CallSheet
    | undefined;

  const isAIGenerated = Boolean(generatedSheet) && !isEditing;

  // Initialise call sheet data
  const [data, setData] = useState<CallSheet | null>(() => {
    // Editing an existing call sheet
    if (id) {
      try {
        return getCallSheetById(id) ?? null;
      } catch {
        return null;
      }
    }

    // AI-generated call sheet
    if (generatedSheet) {
      return generatedSheet;
    }

    // Manually created call sheet
    return initialData;
  });

  // Load cast directory
  const [castMembers, setCastMembers] = useState<
    CastMember[] | null
  >(() => {
    try {
      return getCastMembers();
    } catch {
      return null;
    }
  });

  const [error, setError] = useState("");

  // Handle invalid ID or storage failure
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

  // Check for unmatched AI-generated actors
  const hasUnmatchedCast = data.cast.some(
    (member) => !member.id && Boolean(member.name)
  );

  // Update form data
  const updateData = (updates: Partial<CallSheet>) => {
    setData((prev) =>
      prev ? { ...prev, ...updates } : prev
    );

    setError("");
  };

  // Create a cast member directly from the editor
  const handleCreateCastMember = (
    name: string,
    character: string
  ): CastMember => {
    const normalize = (value: string) =>
      value.trim().toLowerCase();

    // Get latest cast directory
    const existingMembers = getCastMembers();

    // Check whether the actor already exists
    const existing = existingMembers.find(
      (member) =>
        normalize(member.name) === normalize(name) &&
        normalize(member.character) === normalize(character)
    );

    // Reuse existing actor
    if (existing) {
      setCastMembers(existingMembers);
      return existing;
    }

    // Create new actor
    const newMember: CastMember = {
      id: crypto.randomUUID(),
      name: name.trim(),
      character: character.trim(),
    };

    // Persist actor in localStorage
    createCastMember(newMember);

    // Update cast directory without refreshing
    setCastMembers([newMember, ...existingMembers]);

    return newMember;
  };

  const returnFromEditor = (selectedId?: string) => {
    if (returnToDetail && location.state?.fromDetail) {
      navigate(-1);
    } else if (returnToDetail) {
      navigate(`/callsheets/${id}`, { replace: true });
    } else {
      navigate("/", { replace: true, state: { selectedId } });
    }
  };

  // Save new or existing call sheet
  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate shoot details
    if (
      !data.date ||
      !data.location.trim() ||
      !data.generalCallTime
    ) {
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

    // Validate unmatched actors
    if (hasUnmatchedCast) {
      setError(
        "Please match or add all actors to the cast directory before saving."
      );
      return;
    }

    // Validate cast assignments
    const invalidCast = data.cast.some(
      (member) => !member.id || !member.callTime
    );

    if (invalidCast) {
      setError(
        "Please select an actor and enter their call time."
      );
      return;
    }

    // Prevent duplicate actor assignments
    const castIds = data.cast.map((member) => member.id);

    if (new Set(castIds).size !== castIds.length) {
      setError(
        "The same actor cannot be assigned more than once."
      );
      return;
    }

    // Prepare final call sheet
    const sheet: CallSheet = {
      ...data,

      id: id ?? crypto.randomUUID(),

      location: data.location.trim(),

      scenes: data.scenes.map((scene) => ({
        ...scene,
        sceneNumber: scene.sceneNumber.trim(),
        description: scene.description.trim(),
      })),

      cast: data.cast.map((member) => ({
        ...member,
        name: member.name.trim(),
        character: member.character.trim(),
      })),
    };

    try {
      if (isEditing) {
        updateCallSheet(sheet);
      } else {
        createCallSheet(sheet);
      }

      returnFromEditor(sheet.id);
    } catch {
      setError(
        "Unable to save the call sheet. Please try again."
      );
    }
  };

  // Cancel changes
  const handleCancel = () => {
    returnFromEditor(id);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Back Button */}
      <button
        type="button"
        onClick={handleCancel}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#904F7D] max-xl:min-h-11"
      >
        <ArrowLeft size={18} />
        {returnToDetail ? "Back to call sheet" : "Back to call sheets"}
      </button>

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-[#1C2D40]">
          {isEditing ? "Edit call sheet" : "New call sheet"}
        </h1>

        <div className="flex items-center gap-3">
          {/* Cancel Button */}
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>

          {/* Save Button */}
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
          >
            <Check size={18} />
            {isEditing ? "Save changes" : "Save call sheet"}
          </button>
        </div>
      </div>

      {/* AI Generated Notice */}
      {isAIGenerated && (
        <div className="rounded-xl border border-[#E8CFE1] bg-[#F8EFF5] p-4">
          <div className="flex items-center gap-2 font-semibold text-[#904F7D]">
            <Sparkles size={20} />
            AI-generated call sheet
          </div>

          <p className="mt-1 text-sm text-slate-600">
            Review the extracted details and make any corrections
            before saving.
          </p>

          {/* Unmatched Cast Warning */}
          {hasUnmatchedCast && (
            <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
              <AlertCircle
                size={18}
                className="shrink-0"
              />

              <span>
                Some actors could not be matched with your cast
                directory. Select an existing actor or add them
                directly below.
              </span>
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
        >
          <AlertCircle
            size={18}
            className="shrink-0"
          />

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
          onCreateMember={handleCreateCastMember}
        />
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
