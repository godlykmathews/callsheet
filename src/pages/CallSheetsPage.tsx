import { useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Plus, Files } from "lucide-react";

import CallSheetCard from "../components/callsheet/CallSheetCard";
import CallSheetPreview from "../components/callsheet/CallSheetPreview";

import { getCallSheets, saveCallSheets } from "../utils/storage";
import { sortCallSheets } from "../utils/time";

import type { CallSheet } from "../types";

export default function CallSheetsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Load call sheets from localStorage
  const [sheets, setSheets] = useState<CallSheet[] | null>(() => {
    try {
      return getCallSheets();
    } catch {
      return null;
    }
  });

  // Keep storage order separate from the displayed list.
  const sortedSheets = useMemo(
    () => (sheets ? sortCallSheets(sheets) : []),
    [sheets]
  );

  // Restore selected sheet after creating or editing
  const [selectedId, setSelectedId] = useState<string | undefined>(
    location.state?.selectedId
  );

  const [error, setError] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  // Handle storage loading failure
  if (sheets === null) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600"
      >
        Unable to load saved call sheets. Please check your browser
        storage.
      </div>
    );
  }

  // Find selected call sheet
  const selectedSheet =
    sortedSheets.find((sheet) => sheet.id === selectedId) ?? sortedSheets[0];

  // Create new call sheet
  const handleCreate = () => {
    navigate("/callsheets/new");
  };

  // Edit existing call sheet
  const handleEdit = (id: string) => {
    navigate(`/callsheets/${id}/edit`);
  };

  // Duplicate call sheet
  const handleDuplicate = (id: string) => {
    const sheet = sheets.find((item) => item.id === id);

    if (!sheet) return;

    const duplicate: CallSheet = {
      ...structuredClone(sheet),
      id: crypto.randomUUID(),
    };

    const updatedSheets = [duplicate, ...sheets];

    try {
      saveCallSheets(updatedSheets);

      setSheets(updatedSheets);
      setSelectedId(duplicate.id);
      setError("");
    } catch {
      setError("Unable to duplicate the call sheet.");
    }
  };

  // Delete call sheet
  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this call sheet?"
    );

    if (!confirmed) return;

    const updatedSheets = sheets.filter((sheet) => sheet.id !== id);

    try {
      saveCallSheets(updatedSheets);

      setSheets(updatedSheets);

      if (selectedSheet?.id === id) {
        setSelectedId(undefined);
      }

      setError("");
    } catch {
      setError("Unable to delete the call sheet.");
    }
  };

  // Export call sheet as PDF
  const handleExport = async () => {
    if (!selectedSheet || isExporting) return;

    try {
      setIsExporting(true);
      setError("");

      const { exportCallSheetPDF } = await import("../utils/export");

      exportCallSheetPDF(selectedSheet);
    } catch (error) {
      console.error("PDF export failed:", error);

      setError(
        "Unable to export the call sheet. Please try again."
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
      {/* Left Section - Call Sheets */}
      <div className="min-w-0 space-y-6">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-[#1C2D40]">
            Call sheets
          </h1>

          <button
            type="button"
            onClick={handleCreate}
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
          >
            <Plus size={20} />
            New call sheet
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

        {/* Call Sheet List */}
        <div className="space-y-4">
          {sheets.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
              <div className="rounded-full bg-[#F8EFF5] p-4">
                <Files
                  size={32}
                  strokeWidth={1.5}
                  className="text-[#904F7D]"
                />
              </div>

              <h2 className="text-lg font-semibold text-[#1C2D40]">
                No call sheets yet
              </h2>

              <p className="text-sm text-slate-500">
                Create your first call sheet to get started.
              </p>

              <button
                type="button"
                onClick={handleCreate}
                className="mt-2 flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69]"
              >
                <Plus size={18} />
                Create call sheet
              </button>
            </div>
          ) : (
            /* Call Sheet Cards */
            sortedSheets.map((sheet) => (
              <CallSheetCard
                key={sheet.id}
                sheet={{
                  id: sheet.id,
                  date: sheet.date,
                  location: sheet.location,
                  generalCallTime: sheet.generalCallTime,
                  sceneCount: sheet.scenes.length,
                  castCount: sheet.cast.length,
                }}
                isSelected={selectedSheet?.id === sheet.id}
                onSelect={() => setSelectedId(sheet.id)}
                onDuplicate={() => handleDuplicate(sheet.id)}
                onDelete={() => handleDelete(sheet.id)}
              />
            ))
          )}
        </div>
      </div>

      {/* Right Section - Call Sheet Preview */}
      <div className="min-w-0 xl:sticky xl:top-8 xl:self-start">
        {selectedSheet ? (
          <div className="space-y-3">
            <CallSheetPreview
              data={selectedSheet}
              onEdit={() => handleEdit(selectedSheet.id)}
              onExport={handleExport}
            />

            {/* Export Loading State */}
            {isExporting && (
              <p
                role="status"
                className="text-center text-sm font-medium text-[#904F7D]"
              >
                Generating PDF...
              </p>
            )}
          </div>
        ) : (
          /* Empty Preview */
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <Files
              size={36}
              strokeWidth={1.5}
              className="text-slate-400"
            />

            <h2 className="text-lg font-semibold text-[#1C2D40]">
              No preview available
            </h2>

            <p className="text-sm text-slate-500">
              Select a call sheet to preview.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
