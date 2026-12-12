import { Plus, Trash2 } from "lucide-react";
import type { Scene } from "../../types";

interface Props {
  scenes: Scene[];
  onChange: (scenes: Scene[]) => void;
}

export default function SceneForm({ scenes, onChange }: Props) {
  const addScene = () => {
    const newScene: Scene = {
      id: crypto.randomUUID(),
      sceneNumber: "",
      description: "",
      time: "",
    };

    onChange([...scenes, newScene]);
  };

  const updateScene = (id: string, updates: Partial<Scene>) => {
    onChange(
      scenes.map((scene) =>
        scene.id === id ? { ...scene, ...updates } : scene
      )
    );
  };

  const removeScene = (id: string) => {
    onChange(scenes.filter((scene) => scene.id !== id));
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Scenes</h2>

        <button
          type="button"
          onClick={addScene}
          className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white"
        >
          <Plus size={16} />
          Add Scene
        </button>
      </div>

      {scenes.length === 0 && (
        <p className="text-sm text-gray-500">No scenes added yet.</p>
      )}

      {scenes.map((scene) => (
        <div
          key={scene.id}
          className="grid grid-cols-1 items-center gap-3 rounded-lg border border-gray-200 p-4 md:grid-cols-[1fr_3fr_1fr_auto]"
        >
          <input
            type="text"
            aria-label="Scene number"
            placeholder="Scene No."
            value={scene.sceneNumber}
            onChange={(e) =>
              updateScene(scene.id, { sceneNumber: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />

          <input
            type="text"
            aria-label="Scene description"
            placeholder="Short description"
            value={scene.description}
            onChange={(e) =>
              updateScene(scene.id, { description: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />

          <input
            type="time"
            aria-label="Scene time"
            value={scene.time}
            onChange={(e) =>
              updateScene(scene.id, { time: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />

          <button
            type="button"
            aria-label="Remove scene"
            onClick={() => removeScene(scene.id)}
            className="rounded-lg p-3 text-red-500 hover:bg-red-50"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
    </section>
  );
}