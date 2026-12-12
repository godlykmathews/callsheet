import type { CallSheet } from "../../types";

type ShootDetailsData = Pick<
  CallSheet,
  "date" | "location" | "generalCallTime"
>;

interface Props {
  data: ShootDetailsData;
  onChange: (updates: Partial<ShootDetailsData>) => void;
}

export default function ShootDetails({ data, onChange }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">Shoot Details</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <label htmlFor="date" className="block text-sm font-medium">
            Shoot Date
          </label>
          <input
            id="date"
            type="date"
            value={data.date}
            onChange={(e) => onChange({ date: e.target.value })}
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="location" className="block text-sm font-medium">
            Location
          </label>
          <input
            id="location"
            type="text"
            placeholder="Enter shoot location"
            value={data.location}
            onChange={(e) => onChange({ location: e.target.value })}
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="callTime" className="block text-sm font-medium">
            General Call Time
          </label>
          <input
            id="callTime"
            type="time"
            value={data.generalCallTime}
            onChange={(e) => onChange({ generalCallTime: e.target.value })}
            className="w-full rounded-lg border border-gray-300 p-3"
            required
          />
        </div>
      </div>
    </section>
  );
}