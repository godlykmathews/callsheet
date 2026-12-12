import { useState } from "react";
import { Clapperboard, Eye, Pencil } from "lucide-react";

import ShootDetails from "./components/callsheet/ShootDetails";
import SceneForm from "./components/callsheet/SceneForm";
import CastForm from "./components/callsheet/CastForm";
import CallSheetPreview from "./components/callsheet/CallSheetPreview";

import { loadCallSheet, saveCallSheet } from "./utils/storage";
import type { CallSheet } from "./types";

const initialData: CallSheet = {
  date: "",
  location: "",
  generalCallTime: "",
  scenes: [],
  cast: [],
};

export default function App() {
  const [data, setData] = useState<CallSheet>(
    () => loadCallSheet() ?? initialData
  );

  const [isPreview, setIsPreview] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const updateData = (updates: Partial<CallSheet>) => {
    const updatedData = { ...data, ...updates };

    setData(updatedData);
    setSaveFailed(!saveCallSheet(updatedData));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Clapperboard size={24} />
            <h1 className="text-xl font-bold">CallSheet</h1>
          </div>

          {isPreview ? (
            <button
              type="button"
              onClick={() => setIsPreview(false)}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium"
            >
              <Pencil size={16} />
              Edit
            </button>
          ) : (
            <button
              type="submit"
              form="callsheet-form"
              className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white"
            >
              <Eye size={16} />
              Preview
            </button>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-4xl px-4 py-8">
        {saveFailed && (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            Unable to save changes to browser storage.
          </p>
        )}

        {isPreview ? (
          <CallSheetPreview data={data} />
        ) : (
          <form
            id="callsheet-form"
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setIsPreview(true);
            }}
          >
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <ShootDetails
                data={data}
                onChange={updateData}
              />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <SceneForm
                scenes={data.scenes}
                onChange={(scenes) => updateData({ scenes })}
              />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <CastForm
                cast={data.cast}
                onChange={(cast) => updateData({ cast })}
              />
            </div>

            {!saveFailed && (
              <p className="text-center text-xs text-gray-500">
                Changes are automatically saved in this browser.
              </p>
            )}
          </form>
        )}
      </main>
    </div>
  );
}