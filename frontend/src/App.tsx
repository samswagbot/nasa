import { useMemo, useState } from "react";
import { DatePicker } from "./components/DatePicker";
import { SortControls } from "./components/SortControls";
import { NeoTable } from "./components/NeoTable";
import { useNeoData } from "./hooks/useNeoData";
import type { SortKey } from "./types";

export default function App() {
  // Selected date (defaults to today)
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  // Sorting state
  const [sortKey, setSortKey] = useState<SortKey>("miss_distance_km");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  // Data + async state from the backend
  const { data, loading, error, fetchByDate } = useNeoData();

  /**
   * Sort objects on the client.
   * - Creates a copy of the array (sort mutates)
   * - Sorts by the selected numeric field
   * - Explicitly pushes null/undefined values to the bottom
   * - Memoized to avoid unnecessary re-sorting
   */
  const sortedObjects = useMemo(
    () =>
      [...(data?.objects ?? [])].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];

        if (aVal == null && bVal == null) return 0;
        if (aVal == null) return 1;
        if (bVal == null) return -1;

        return sortDir === "asc" ? aVal - bVal : bVal - aVal;
      }),
    [data, sortKey, sortDir]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100">
      <main className="mx-auto max-w-5xl px-4 py-10">
        {/* Header */}
        <header className="mb-8 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            NASA Near-Earth Objects
          </h1>
          <p className="text-sm text-slate-300">
            Pick a date to view near-Earth objects and sort by size, closeness,
            or velocity.
          </p>
        </header>

        <section className="space-y-6">
          {/* Controls */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
            <DatePicker
              date={date}
              onChange={setDate}
              onSubmit={() => fetchByDate(date)}
              loading={loading}
            />

            <div className="h-px w-full bg-white/10" />

            <SortControls
              sortKey={sortKey}
              sortDir={sortDir}
              onSortKeyChange={setSortKey}
              onToggleDir={() =>
                setSortDir((d) => (d === "asc" ? "desc" : "asc"))
              }
            />
          </div>

          {/* Error state */}
          {error && (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">
              <strong>Request failed</strong>
              <div className="mt-1 opacity-90">{error}</div>
            </div>
          )}

          {/* Data / Empty state */}
          {data ? (
            <NeoTable objects={sortedObjects} />
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              Choose a date and click{" "}
              <span className="font-semibold text-slate-100">
                Fetch objects
              </span>
              .
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-10 text-xs text-slate-500">
          Data source: NASA NEO Feed API
        </footer>
      </main>
    </div>
  );
}
