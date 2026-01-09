export function DatePicker({
  date,
  onChange,
  onSubmit,
  loading,
}: {
  date: string;
  onChange: (date: string) => void;
  onSubmit: () => void;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
        Date
        <input
          type="date"
          value={date}
          onChange={(e) => onChange(e.target.value)}
          className="w-fit rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition focus:border-white/20 focus:bg-white/10"
        />
      </label>

      <button
        type="button"
        onClick={onSubmit}
        disabled={loading}
        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-60"
      >
        {loading ? "Fetching…" : "Fetch objects"}
      </button>
    </div>
  );
}
