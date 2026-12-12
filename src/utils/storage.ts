import type { CallSheet } from "../types";

const STORAGE_KEY = "callSheet";

export const saveCallSheet = (data: CallSheet): boolean => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
};

export const loadCallSheet = (): CallSheet | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const clearCallSheet = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};