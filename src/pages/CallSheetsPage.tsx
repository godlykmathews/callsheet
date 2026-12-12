import { useState } from "react";
import { Plus } from "lucide-react";

const mockCallSheets = [
  {
    id: "1",
    date: "2027-01-17",
    location: "Canal House, Kottayam",
    generalCallTime: "06:30",
    sceneCount: 3,
    castCount: 2,
  },
  {
    id: "2",
    date: "2027-01-18",
    location: "Lake Road, Kumarakom",
    generalCallTime: "05:45",
    sceneCount: 4,
    castCount: 3,
  },
  {
    id: "3",
    date: "2027-01-19",
    location: "Old Market, Kottayam",
    generalCallTime: "08:00",
    sceneCount: 5,
    castCount: 6,
  },
  {
    id: "4",
    date: "2027-01-20",
    location: "Hill View, Vagamon",
    generalCallTime: "07:15",
    sceneCount: 2,
    castCount: 4,
  },
];

export default function CallSheetsPage() {
  const [selectedId, setSelectedId] = useState(mockCallSheets[0]?.id);

  const selectedSheet = mockCallSheets.find(
    (sheet) => sheet.id === selectedId
  );

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
      {/* Left Section */}
      <div className="min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-[#1C2D40]">
            Call sheets
          </h1>

          <button
            type="button"
            disabled
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white"
          >
            <Plus size={20} />
            New call sheet
          </button>
        </div>

        {/* Call Sheet List */}
        <div className="space-y-4">
          {mockCallSheets.map((sheet) => (
            <button
              key={sheet.id}
              type="button"
              onClick={() => setSelectedId(sheet.id)}
              aria-pressed={selectedId === sheet.id}
              className={`w-full rounded-xl border p-6 text-left transition-colors ${
                selectedId === sheet.id
                  ? "border-[#904F7D] bg-[#F8EFF5]"
                  : "border-gray-200 bg-white hover:border-[#904F7D]"
              }`}
            >
              <h2 className="text-lg font-semibold">
                {sheet.location}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {sheet.date}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Right Section - Preview */}
      <div className="min-w-0 rounded-2xl border border-gray-200 bg-white p-6 xl:sticky xl:top-8 xl:self-start">
        <h2 className="text-2xl font-bold tracking-tight">
          Preview
        </h2>

        {selectedSheet ? (
          <div className="mt-6 space-y-4">
            <p>{selectedSheet.location}</p>
            <p>{selectedSheet.date}</p>

            <div className="rounded-xl bg-[#F8EFF5] p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#904F7D]">
                General Call Time
              </p>

              <p className="mt-1 text-3xl font-bold text-[#904F7D]">
                {selectedSheet.generalCallTime}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-slate-500">
            Select a call sheet to preview.
          </p>
        )}
      </div>
    </div>
  );
}