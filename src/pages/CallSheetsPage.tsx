import { useState } from "react";
import { Plus, Files } from "lucide-react";

import CallSheetCard from "../components/callsheet/CallSheetCard";
import CallSheetPreview from "../components/callsheet/CallSheetPreview";

// Mock Cast Data
const mockCast = [
  {
    id: "1",
    name: "Maya Nair",
    character: "Leela",
    callTime: "05:45",
  },
  {
    id: "2",
    name: "Arun Das",
    character: "Ravi",
    callTime: "06:00",
  },
  {
    id: "3",
    name: "Anjali Paul",
    character: "Meera",
    callTime: "07:15",
  },
  {
    id: "4",
    name: "Rahul Varma",
    character: "Arjun",
    callTime: "08:30",
  },
  {
    id: "5",
    name: "Sara Thomas",
    character: "Nina",
    callTime: "09:00",
  },
  {
    id: "6",
    name: "Joel Kurian",
    character: "Dev",
    callTime: "10:00",
  },
];

// Mock Scene Data
const mockScenes = [
  {
    id: "1",
    sceneNumber: "8",
    description: "Leela finds the letter",
    time: "07:15",
  },
  {
    id: "2",
    sceneNumber: "3A",
    description: "Packing the bag",
    time: "09:30",
  },
  {
    id: "3",
    sceneNumber: "11",
    description: "Leaving the house",
    time: "13:15",
  },
  {
    id: "4",
    sceneNumber: "12",
    description: "Meeting at the station",
    time: "15:30",
  },
  {
    id: "5",
    sceneNumber: "14",
    description: "Evening conversation",
    time: "17:00",
  },
];

// Mock Call Sheets
const mockCallSheets = [
  {
    id: "1",
    date: "2027-01-17",
    location: "Canal House, Kottayam",
    generalCallTime: "06:30",
    scenes: mockScenes.slice(0, 3),
    cast: mockCast.slice(0, 2),
  },
  {
    id: "2",
    date: "2027-01-18",
    location: "Lake Road, Kumarakom",
    generalCallTime: "05:45",
    scenes: mockScenes.slice(1, 5),
    cast: mockCast.slice(0, 3),
  },
  {
    id: "3",
    date: "2027-01-19",
    location: "Old Market, Kottayam",
    generalCallTime: "08:00",
    scenes: mockScenes,
    cast: mockCast,
  },
  {
    id: "4",
    date: "2027-01-20",
    location: "Hill View, Vagamon",
    generalCallTime: "07:15",
    scenes: mockScenes.slice(3, 5),
    cast: mockCast.slice(2, 6),
  },
];

export default function CallSheetsPage() {
  const [sheets, setSheets] = useState(mockCallSheets);

  const [selectedId, setSelectedId] = useState<string | undefined>(
    mockCallSheets[0]?.id
  );

  // Find selected call sheet
  const selectedSheet =
    sheets.find((sheet) => sheet.id === selectedId) ?? sheets[0];

  // Duplicate call sheet
  const handleDuplicate = (id: string) => {
    const sheet = sheets.find((item) => item.id === id);

    if (!sheet) return;

    const duplicate = {
      ...structuredClone(sheet),
      id: crypto.randomUUID(),
    };

    setSheets((prev) => [duplicate, ...prev]);
    setSelectedId(duplicate.id);
  };

  // Delete call sheet
  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this call sheet?"
    );

    if (!confirmed) return;

    setSheets((prev) => prev.filter((sheet) => sheet.id !== id));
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
            disabled
            className="flex items-center gap-2 rounded-xl bg-[#904F7D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#783F69] disabled:cursor-not-allowed"
          >
            <Plus size={20} />
            New call sheet
          </button>
        </div>

        {/* Call Sheet Cards */}
        <div className="space-y-4">
          {sheets.length === 0 ? (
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
            </div>
          ) : (
            sheets.map((sheet) => (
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
          <CallSheetPreview data={selectedSheet} />
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <Files
              size={36}
              strokeWidth={1.5}
              className="text-slate-400"
            />

            <p className="text-sm text-slate-500">
              Select a call sheet to preview.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}