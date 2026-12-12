import { z } from "zod";
import { getCastMembers } from "./castStorage";

import type { CallSheet } from "../types";

// Validate time format
const timeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
  .or(z.literal(""));

// Validate AI response
const generatedSheetSchema = z.object({
  date: z.iso.date().or(z.literal("")),
  location: z.string(),
  generalCallTime: timeSchema,

  scenes: z.array(
    z.object({
      sceneNumber: z.string(),
      description: z.string(),
      time: timeSchema,
    })
  ),

  cast: z.array(
    z.object({
      name: z.string(),
      character: z.string(),
      callTime: timeSchema,
    })
  ),
});

export const generateCallSheet = async (
  text: string
): Promise<CallSheet> => {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.error || "Failed to generate call sheet"
    );
  }

  const parsed = generatedSheetSchema.safeParse(result.data);

  if (!parsed.success) {
    throw new Error("AI returned invalid call sheet data.");
  }

  const generated = parsed.data;

  // Load existing cast directory
  const castMembers = getCastMembers();

  const normalize = (value: string) =>
    value.trim().toLowerCase();

  // Match generated cast with existing actors
  const cast = generated.cast.map((actor) => {
    const matches = castMembers.filter(
      (member) =>
        normalize(member.name) === normalize(actor.name) &&
        (!actor.character.trim() ||
          normalize(member.character) === normalize(actor.character))
    );

    const existing = matches.length === 1 ? matches[0] : undefined;

    return {
      id: existing?.id ?? "",
      name: existing?.name ?? actor.name,
      character: existing?.character ?? actor.character,
      callTime: actor.callTime,
    };
  });

  // Generate IDs for scenes
  const scenes = generated.scenes.map((scene) => ({
    id: crypto.randomUUID(),
    sceneNumber: scene.sceneNumber,
    description: scene.description,
    time: scene.time,
  }));

  return {
    id: "",
    date: generated.date,
    location: generated.location,
    generalCallTime: generated.generalCallTime,
    scenes,
    cast,
  };
};