import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";

import ShootDetails from "../components/callsheet/ShootDetails";
import SceneForm from "../components/callsheet/SceneForm";
import CastForm from "../components/callsheet/CastForm";

import { mockCast } from "../data/mockData";
import { createCallSheet } from "../utils/storage";

import type { CallSheet } from "../types";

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

  const [data, setData] = useState<CallSheet>(initialData);
  const [error, setError] = useState("");

  const updateData = (updates: Partial<CallSheet>) => {
    setData((prev) => ({
      ...prev,
      ...updates,
    }));

    setError("");
  };

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!data.location.trim()) {
      setError("Please enter a valid location.");
      return;
    }

    const invalidScene = data.scenes.some(
      (scene) =>
        !scene.sceneNumber.trim() || !scene.description.trim()
    );

    if (invalidScene) {
      setError("Please complete all scene details.");
      return;
    }

    const newSheet: CallSheet = {
      ...data,
      id: crypto.randomUUID(),
      location: data.location.trim(),
    };

    try {
      createCallSheet(newSheet);
      navigate("/");
    } catch {
      setError("Unable to save the call sheet. Please try again.");
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Back Button */}
      <button
        type="button"
        onClick={handleCancel}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#904F7D]"
      >
        <ArrowLeft size={18} />
        Back to call sheets
      </button>

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-[#1C2D40]">
          New call sheet
        </h1>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#783F69]"
          >
            <Check size={18} />
            Save call sheet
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
          castMembers={mockCast}
          onChange={(cast) => updateData({ cast })}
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