import { CalendarDays, MapPin, Clock, Users, Clapperboard } from "lucide-react";
import type { CallSheet } from "../../types";
import { formatTime, sortByTime } from "../../utils/time";

interface Props {
  data: CallSheet;
}

export default function CallSheetPreview({ data }: Props) {
  const sortedScenes = sortByTime(data.scenes, (scene) => scene.time);
  const sortedCast = sortByTime(data.cast, (member) => member.callTime);

  const formattedDate = data.date
    ? new Date(`${data.date}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date not set";

  return (
    <article className="mx-auto max-w-3xl space-y-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
      {/* Shoot details */}
      <header className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">
          Call Sheet
        </h1>

        <div className="flex items-center gap-2 text-gray-600">
          <CalendarDays size={18} />
          <span>{formattedDate}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <MapPin size={18} className="shrink-0" />
          <span>{data.location || "Location not set"}</span>
        </div>

        <div className="rounded-xl bg-black p-5 text-white">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Clock size={16} />
            General Call Time
          </div>

          <p className="mt-2 text-3xl font-bold">
            {formatTime(data.generalCallTime) || "Not set"}
          </p>
        </div>
      </header>

      {/* Cast */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <Users size={20} />
          Cast ({sortedCast.length})
        </h2>

        {sortedCast.length === 0 && (
          <p className="text-sm text-gray-500">
            No cast members added.
          </p>
        )}

        <div className="divide-y divide-gray-200">
          {sortedCast.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="min-w-0 break-words">
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-gray-500">
                  {member.character}
                </p>
              </div>

              <span className="shrink-0 rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-semibold">
                {formatTime(member.callTime) || "TBD"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Shooting schedule */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <Clapperboard size={20} />
          Scenes ({sortedScenes.length})
        </h2>

        {sortedScenes.length === 0 && (
          <p className="text-sm text-gray-500">
            No scenes scheduled.
          </p>
        )}

        <div className="divide-y divide-gray-200">
          {sortedScenes.map((scene) => (
            <div
              key={scene.id}
              className="flex items-start justify-between gap-4 py-4"
            >
              <div className="min-w-0 break-words">
                <p className="font-semibold">
                  Scene {scene.sceneNumber}
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  {scene.description}
                </p>
              </div>

              <span className="shrink-0 rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-semibold">
                {formatTime(scene.time) || "TBD"}
              </span>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}