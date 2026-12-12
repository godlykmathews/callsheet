import type { CallSheet } from "../types";
import { mockCallSheets } from "../data/mockData";

const STORAGE_KEY = "callsheet_sheets";

export const getCallSheets = (): CallSheet[] => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) return mockCallSheets;

  const parsed = JSON.parse(stored);

  if (!Array.isArray(parsed)) {
    throw new Error("Invalid call sheet data");
  }

  return parsed;
};

export const saveCallSheets = (sheets: CallSheet[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sheets));
};

export const createCallSheet = (sheet: CallSheet): void => {
  const sheets = getCallSheets();

  saveCallSheets([sheet, ...sheets]);
};

export const getCallSheetById = (
  id: string
): CallSheet | undefined => {
  const sheets = getCallSheets();

  return sheets.find((sheet) => sheet.id === id);
};

export const updateCallSheet = (updatedSheet: CallSheet): void => {
  const sheets = getCallSheets();

  const exists = sheets.some(
    (sheet) => sheet.id === updatedSheet.id
  );

  if (!exists) {
    throw new Error("Call sheet not found");
  }

  const updatedSheets = sheets.map((sheet) =>
    sheet.id === updatedSheet.id ? updatedSheet : sheet
  );

  saveCallSheets(updatedSheets);
};