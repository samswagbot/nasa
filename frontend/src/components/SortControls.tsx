import type { SortKey } from "../types";

const OPTIONS: { value: SortKey; label: string }[] = [
  { value: "size_meters", label: "Size" },
  { value: "miss_distance_km", label: "Closeness" },
  { value: "relative_velocity_kph", label: "Velocity" },
];

export function SortControls({
  sortKey,
  sortDir,
  onSortKeyChange,
  onToggleDir,
}: {
  sortKey: SortKey;
  sortDir: "asc" | "desc";
  onSortKeyChange: (key: SortKey) => void;
  onToggleDir: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-slate-200">Sort</span>

        <select
          value={sortKey}
          onChange={(e) => onSortKeyChange(e.target.value as SortKey)}
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition focus:border-white/20 focus:bg-white/10"
        >
          {OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={onToggleDir}
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10"
          title="Toggle sort direction"
        >
          {sortDir === "asc" ? "↑ Asc" : "↓ Desc"}
        </button>
      </div>

      <p className="text-xs text-slate-400">
        Tip: smaller miss distance = closer to Earth.
      </p>
    </div>
  );
}
