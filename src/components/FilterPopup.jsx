import { useEffect, useMemo, useState } from "react";

export default function FilterPopup({

  open,
  onClose,
  initialValue,
  onApply,
}) {
  const [draft, setDraft] = useState(initialValue);

  useEffect(() => {
    if (!open) return;
    // Set on next tick to avoid cascading renders warning.
    queueMicrotask(() => setDraft(initialValue));
  }, [open, initialValue]);



  const hasAnyFilter = useMemo(() => {
    return (
      (draft.firstName || "").trim() ||
      (draft.lastName || "").trim() ||
      (draft.email || "").trim() ||
      (draft.department || "").trim()
    );
  }, [draft]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="absolute right-4 top-4 w-[min(520px,calc(100vw-32px))] rounded-xl bg-white shadow-xl border border-slate-200">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Filter users</h2>
          <button onClick={onClose} className="text-slate-600 hover:text-slate-900">✕</button>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="text-xs font-medium text-slate-700">First name</span>
            <input
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
              value={draft.firstName}
              onChange={(e) => setDraft((d) => ({ ...d, firstName: e.target.value }))}
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-slate-700">Last name</span>
            <input
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
              value={draft.lastName}
              onChange={(e) => setDraft((d) => ({ ...d, lastName: e.target.value }))}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-slate-700">Email</span>
            <input
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
              value={draft.email}
              onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-slate-700">Department</span>
            <input
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
              value={draft.department}
              onChange={(e) => setDraft((d) => ({ ...d, department: e.target.value }))}
            />
          </label>
        </div>

        <div className="p-4 border-t border-slate-200 flex flex-col sm:flex-row gap-2 sm:justify-end sm:items-center">
          <button
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            onClick={() => setDraft(initialValue)}
          >
            Reset
          </button>
          <button
            disabled={!hasAnyFilter}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-50"
            onClick={() => onApply(draft)}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

