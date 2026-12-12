import type { CastMember } from "../types";
import { mockCast } from "../data/mockData";
import { getCallSheets } from "./storage";

const STORAGE_KEY = "callsheet_cast";

export const getCastMembers = (): CastMember[] => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return mockCast.map(({ id, name, character }) => ({
      id,
      name,
      character,
    }));
  }

  const parsed = JSON.parse(stored);

  if (
    !Array.isArray(parsed) ||
    !parsed.every(
      (member) =>
        typeof member?.id === "string" &&
        typeof member?.name === "string" &&
        typeof member?.character === "string"
    )
  ) {
    throw new Error("Invalid cast data");
  }

  return parsed;
};

export const saveCastMembers = (members: CastMember[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
};

export const createCastMember = (member: CastMember): void => {
  const members = getCastMembers();

  saveCastMembers([member, ...members]);
};

export const updateCastMember = (member: CastMember): void => {
  const members = getCastMembers();

  const updatedMembers = members.map((item) =>
    item.id === member.id ? member : item
  );

  saveCastMembers(updatedMembers);
};

export const deleteCastMember = (id: string): void => {
  const members = getCastMembers();
  const sheets = getCallSheets();

  const isAssigned = sheets.some((sheet) =>
    sheet.cast.some((member) => member.id === id)
  );

  if (isAssigned) {
    throw new Error(
      "Remove this actor from their call sheets before deleting."
    );
  }

  const updatedMembers = members.filter(
    (member) => member.id !== id
  );

  saveCastMembers(updatedMembers);
};