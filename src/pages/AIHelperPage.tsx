import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, LoaderCircle, AlertCircle } from "lucide-react";

import { generateCallSheet } from "../utils/ai";

export default function AIHelperPage() {
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!text.trim() || isGenerating) return;

    try {
      setIsGenerating(true);
      setError("");

      const generatedSheet = await generateCallSheet(text);

      // Open editor with generated data
      navigate("/callsheets/new", {
        state: {
          generatedSheet,
        },
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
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

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
        >
          <AlertCircle size={20} className="shrink-0" />
          {error}
        </div>
      )}

      {/* Main Card */}
      <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <label
          htmlFor="sceneList"
          className="block text-xl font-bold text-[#1C2D40]"
        >
          Scene list
        </label>

        {/* Text Input */}
        <textarea
          id="sceneList"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
          }}
          disabled={isGenerating}
          maxLength={10000}
          placeholder={`17 Jan 2027, Canal House, Kottayam
General call at 6:30 AM

7:15 AM - Scene 8 - Leela finds the letter
9:30 AM - Scene 3A - Packing the bag
1:15 PM - Scene 11 - Leaving the house

Cast:
Maya Nair as Leela - 5:45 AM
Arun Das as Ravi - 6:00 AM`}
          className="min-h-[350px] w-full resize-y rounded-xl border border-gray-300 bg-white p-5 text-base leading-7 text-[#1C2D40] outline-none transition-colors placeholder:text-slate-400 focus:border-[#904F7D] focus:ring-1 focus:ring-[#904F7D] disabled:bg-gray-50 md:min-h-[50vh]"
        />

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm text-slate-400">
            {text.length.toLocaleString()} / 10,000 characters
          </span>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={!text.trim() || isGenerating}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#904F7D] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#783F69] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <LoaderCircle size={21} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={21} strokeWidth={1.8} />
                Generate
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Your text is sent to OpenAI for processing. Review the
          generated details before saving.
        </p>
      </div>
    </div>
  );
}