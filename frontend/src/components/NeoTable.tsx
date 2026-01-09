import type { Neo } from "../types";


// Formats numeric values for display.
// - Returns an em dash for null/invalid values
// - Rounds integers by default
// - Supports fixed decimals when needed (e.g. size in meters)
function fmt(n: number | null, digits = 0) {
  if (n == null || Number.isNaN(n)) return "—";
  return digits ? n.toFixed(digits) : Math.round(n).toLocaleString();
}

export function NeoTable({ objects }: { objects: Neo[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-100">Objects</h2>
        <span className="text-xs text-slate-300">
          {objects.length.toLocaleString()}{" "}
          {objects.length === 1 ? "result" : "results"}
        </span>
      </div>

      {objects.length === 0 ? (
        <div className="px-4 py-10 text-center text-sm text-slate-300">
          No objects found for this date.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse">
            <thead className="bg-black/20">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Name
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Size (m)
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Distance (km)
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Velocity (km/h)
                </th>
              </tr>
            </thead>

            <tbody>
              {objects.map((o) => (
                <tr
                  key={o.name}
                  className="border-t border-white/10 odd:bg-white/[0.03] hover:bg-white/[0.07]"
                >
                  <td className="px-4 py-3 text-sm text-slate-100">{o.name}</td>
                  <td className="px-4 py-3 text-right text-sm text-slate-100">
                    {fmt(o.size_meters, 2)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-slate-100">
                    {fmt(o.miss_distance_km)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-slate-100">
                    {fmt(o.relative_velocity_kph)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
