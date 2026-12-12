import {
  CalendarDays,
  MapPin,
  Users,
  Clapperboard,
  Download,
  Share2,
  Pencil,
} from "lucide-react";

import { formatTime, sortByTime } from "../../utils/time";

interface PreviewCast {
  id: string;
  name: string;
  character: string;
  callTime: string;
}

interface PreviewScene {
  id: string;
  sceneNumber: string;
  description: string;
  time: string;
}

interface Props {
  data: {
    date: string;
    location: string;
    generalCallTime: string;
    cast: PreviewCast[];
    scenes: PreviewScene[];
  };
  onEdit?: () => void;
  onExport?: () => void;
  onShare?: () => void;
}

export default function CallSheetPreview({
  data,
  onEdit,
  onExport,
  onShare,
}: Props) {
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

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight text-[#1C2D40]">
          Preview
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            title="Export"
            aria-label="Export call sheet"
            onClick={onExport}
            disabled={!onExport}
            className="rounded-lg border border-gray-300 p-2 text-[#904F7D] transition-colors hover:bg-[#F8EFF5] disabled:cursor-not-allowed"
          >
            <Download size={18} />
          </button>

          <button
            type="button"
            title="Share"
            aria-label="Share call sheet"
            onClick={onShare}
            disabled={!onShare}
            className="rounded-lg border border-gray-300 p-2 text-[#904F7D] transition-colors hover:bg-[#F8EFF5] disabled:cursor-not-allowed"
          >
            <Share2 size={18} />
          </button>

          <button
            type="button"
            onClick={onEdit}
            disabled={!onEdit}
            className="flex items-center gap-2 rounded-lg bg-[#904F7D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#783F69] disabled:cursor-not-allowed"
          >
            <Pencil size={16} />
            Edit
          </button>
        </div>
      </div>

      {/* Shoot Details */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-3">
          <CalendarDays
            size={20}
            strokeWidth={1.8}
            className="shrink-0 text-[#904F7D]"
          />

          <span className="text-slate-800">
            {formattedDate}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <MapPin
            size={20}
            strokeWidth={1.8}
            className="shrink-0 text-[#904F7D]"
          />

          <span className="break-words text-slate-800">
            {data.location || "Location not set"}
          </span>
        </div>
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

      {/* Cast Calls */}
      <section className="mt-6">
        <div className="mb-2 flex items-center gap-3">
          <Users
            size={23}
            strokeWidth={1.8}
            className="text-[#904F7D]"
          />

          <h3 className="text-xl font-bold text-[#1C2D40]">
            Cast calls
          </h3>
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
                  <p className="break-words font-semibold text-[#1C2D40]">
                    {member.name}
                  </p>

                  <p className="break-words text-sm text-slate-500">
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

          <h3 className="text-xl font-bold text-[#1C2D40]">
            Scenes
          </h3>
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
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#904F7D]">
                    Scene {scene.sceneNumber}
                  </p>

                  <p className="mt-0.5 break-words text-slate-800">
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