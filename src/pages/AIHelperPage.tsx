import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function AIHelperPage() {
  const [text, setText] = useState("");

  const handleGenerate = () => {
    if (!text.trim()) return;

    // AI integration will be added here
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[#1C2D40]">
          AI Helper
        </h1>

        <p className="text-base text-slate-600">
          Paste your scene list to create an editable call sheet.
        </p>
      </div>

      {/* Main Card */}
      <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        {/* Input Label */}
        <label
          htmlFor="sceneList"
          className="block text-xl font-bold text-[#1C2D40]"
        >
          Scene list
        </label>

        {/* Text Area */}
        <textarea
          id="sceneList"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`17 Jan 2027, Canal House, Kottayam
General call at 6:30 AM

7:15 AM - Scene 8 - Leela finds the letter
9:30 AM - Scene 3A - Packing the bag
1:15 PM - Scene 11 - Leaving the house

Cast:
Maya Nair as Leela - 5:45 AM
Arun Das as Ravi - 6:00 AM`}
          className="min-h-[350px] w-full resize-y rounded-xl border border-gray-300 bg-white p-5 text-base leading-7 text-[#1C2D40] outline-none transition-colors placeholder:text-slate-400 focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D] md:min-h-[50vh]"
        />

        {/* Bottom Actions */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-slate-400">
            {text.length} characters
          </span>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={!text.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#904F7D] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#783F69] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles size={21} strokeWidth={1.8} />
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}