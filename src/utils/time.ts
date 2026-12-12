export const formatTime = (time: string): string => {
  if (!time) return "";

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