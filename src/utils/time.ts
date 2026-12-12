import type { CallSheet } from "../types";

export const formatTime = (time: string): string => {
  if (!time || typeof time !== "string") return "";

  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";

  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
};

export const sortByTime = <T>(
  items: T[],
  getTime: (item: T) => string
): T[] => {
  return [...items].sort((a, b) =>
    getTime(a).localeCompare(getTime(b))
  );
};

const getCallTimestamp = ({ date, generalCallTime }: CallSheet): number => {
  if (date?.length !== 10 || generalCallTime?.length !== 5) {
    return Number.MAX_SAFE_INTEGER;
  }

  // Round-trip in UTC to reject normalized dates and times like Feb 30 or 24:00.
  const iso = `${date}T${generalCallTime}:00.000Z`;
  const timestamp = Date.parse(iso);

  return Number.isFinite(timestamp) && new Date(timestamp).toISOString() === iso
    ? timestamp
    : Number.MAX_SAFE_INTEGER;
};

export const sortCallSheets = (sheets: CallSheet[]): CallSheet[] => {
  return sheets
    .map((sheet) => ({ sheet, timestamp: getCallTimestamp(sheet) }))
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(({ sheet }) => sheet);
};
