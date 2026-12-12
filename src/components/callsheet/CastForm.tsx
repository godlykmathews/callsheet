import { Plus, Trash2 } from "lucide-react";
import type { Cast } from "../../types";

interface Props {
  cast: Cast[];
  onChange: (cast: Cast[]) => void;
}

export default function CastForm({ cast, onChange }: Props) {
  const addCast = () => {
    const newCast: Cast = {
      id: crypto.randomUUID(),
      name: "",
      character: "",
      callTime: "",
    };

    onChange([...cast, newCast]);
  };

  const updateCast = (id: string, updates: Partial<Cast>) => {
    onChange(
      cast.map((member) =>
        member.id === id ? { ...member, ...updates } : member
      )
    );
  };

  const removeCast = (id: string) => {
    onChange(cast.filter((member) => member.id !== id));
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Cast</h2>

        <button
          type="button"
          onClick={addCast}
          className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white"
        >
          <Plus size={16} />
          Add Cast
        </button>
      </div>

      {cast.length === 0 && (
        <p className="text-sm text-gray-500">
          No cast members added yet.
        </p>
      )}

      {cast.map((member) => (
        <div
          key={member.id}
          className="grid grid-cols-1 items-center gap-3 rounded-lg border border-gray-200 p-4 md:grid-cols-[2fr_2fr_1fr_auto]"
        >
          <input
            type="text"
            aria-label="Actor name"
            placeholder="Actor name"
            value={member.name}
            onChange={(e) =>
              updateCast(member.id, { name: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />

          <input
            type="text"
            aria-label="Character name"
            placeholder="Character name"
            value={member.character}
            onChange={(e) =>
              updateCast(member.id, { character: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />

          <input
            type="time"
            aria-label="Cast call time"
            value={member.callTime}
            onChange={(e) =>
              updateCast(member.id, { callTime: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />

          <button
            type="button"
            aria-label="Remove cast member"
            onClick={() => removeCast(member.id)}
            className="rounded-lg p-3 text-red-500 hover:bg-red-50"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
    </section>
  );
}