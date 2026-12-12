import { useState } from "react";
import {
  CalendarDays,
  MapPin,
  Users,
  Clapperboard,
  Download,
  Pencil,
} from "lucide-react";

import { formatTime, sortByTime } from "../../utils/time";

import type { CallSheet } from "../../types";

interface Props {
  data: CallSheet;
  onEdit: () => void;
  detail?: boolean;
}

export default function CallSheetPreview({
  data,
  onEdit,
  detail = false,
}: Props) {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");

  const handleExport = async () => {
    if (isExporting) return;

    try {
      setIsExporting(true);
      setError("");
      const { exportCallSheetPDF } = await import("../../utils/export");
      exportCallSheetPDF(data);
    } catch (error) {
      console.error("PDF export failed:", error);
      setError("Unable to export the call sheet. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const sortedCast = sortByTime(data.cast, (member) => member.callTime);
  const sortedScenes = sortByTime(data.scenes, (scene) => scene.time);

  const formattedDate = data.date
    ? new Date(`${data.date}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date not set";

  const location = data.location || "Location not set";
  const SectionHeading = detail ? "h2" : "h3";
  const actions = (
    <div className="flex items-center justify-end gap-2">
      <button
        type="button"
        title={detail ? "Download PDF" : "Export"}
        aria-label={detail ? "Download PDF" : "Export call sheet"}
        onClick={handleExport}
        disabled={isExporting}
        className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 p-2 text-sm font-semibold text-[#904F7D] transition-colors hover:bg-[#F8EFF5] disabled:cursor-not-allowed max-sm:flex-1 max-xl:min-h-11 sm:max-xl:px-4"
      >
        <Download size={18} />
        {detail && "Download PDF"}
      </button>

      <button
        type="button"
        onClick={onEdit}
        className="flex items-center justify-center gap-2 rounded-lg bg-[#904F7D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#783F69] max-xl:min-h-11"
      >
        <Pencil size={16} />
        Edit
      </button>
    </div>
  );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 wrap-anywhere sm:p-6">
      {detail ? (
        <h1 className="text-2xl font-bold tracking-tight text-[#1C2D40] sm:text-3xl">
          {location}
        </h1>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold tracking-tight text-[#1C2D40]">
            Preview
          </h2>
          {actions}
        </div>
      )}

      {/* Shoot Details */}
      <div className="mt-3 space-y-3 xl:mt-6">
        <div className="flex items-center gap-3">
          <CalendarDays
            size={20}
            strokeWidth={1.8}
            className="shrink-0 text-[#904F7D]"
          />
          <span className="text-slate-800">{formattedDate}</span>
        </div>

        {!detail && (
          <div className="flex items-center gap-3">
            <MapPin
              size={20}
              strokeWidth={1.8}
              className="shrink-0 text-[#904F7D]"
            />
            <span className="text-slate-800">{location}</span>
          </div>
        )}
      </div>

      {/* General Call Time */}
      <div className="mt-5 rounded-xl bg-[#F8EFF5] p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#904F7D]">
          General Call Time
        </p>

        <p className="mt-1 text-4xl font-bold tracking-tight text-[#904F7D]">
          {formatTime(data.generalCallTime) || "TBD"}
        </p>
      </div>

      {detail && <div className="mt-4">{actions}</div>}

      {isExporting && (
        <p role="status" className="mt-3 text-center text-sm font-medium text-[#904F7D]">
          Generating PDF...
        </p>
      )}

      {error && (
        <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Cast Calls */}
      <section className="mt-6">
        <div className="mb-2 flex items-center gap-3">
          <Users
            size={23}
            strokeWidth={1.8}
            className="text-[#904F7D]"
          />

          <SectionHeading className="text-xl font-bold text-[#1C2D40]">
            Cast calls
          </SectionHeading>
        </div>

        {sortedCast.length === 0 ? (
          <p className="py-4 text-sm text-slate-500">
            No cast members assigned.
          </p>
        ) : (
          <div className="divide-y divide-gray-200">
            {sortedCast.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-[#1C2D40]">
                    {member.name}
                  </p>

                  <p className="text-sm text-slate-500">
                    {member.character}
                  </p>
                </div>

                <span className="shrink-0 font-medium tabular-nums text-slate-800">
                  {formatTime(member.callTime) || "TBD"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Scenes */}
      <section className="mt-6">
        <div className="mb-2 flex items-center gap-3">
          <Clapperboard
            size={23}
            strokeWidth={1.8}
            className="text-[#904F7D]"
          />

          <SectionHeading className="text-xl font-bold text-[#1C2D40]">
            Scenes
          </SectionHeading>
        </div>

        {sortedScenes.length === 0 ? (
          <p className="py-4 text-sm text-slate-500">
            No scenes scheduled.
          </p>
        ) : (
          <div className="divide-y divide-gray-200">
            {sortedScenes.map((scene) => (
              <div
                key={scene.id}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3 sm:flex sm:justify-between"
              >
                <div className="contents min-w-0 sm:block">
                  <p className="text-sm font-bold text-[#904F7D]">
                    Scene {scene.sceneNumber}
                  </p>

                  <p className="col-span-2 row-start-2 mt-0.5 text-slate-800">
                    {scene.description}
                  </p>
                </div>

                <span className="shrink-0 font-medium tabular-nums text-slate-800">
                  {formatTime(scene.time) || "TBD"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
