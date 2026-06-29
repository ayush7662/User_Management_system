export default function Pagination({

  currentPage,
  totalPages,
  pageSize,
  onPageSizeChange,
  onPrev,
  onNext,
  onGoTo,
}) {
  const pages = [];
  for (let p = 1; p <= totalPages; p++) pages.push(p);

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <label className="text-sm text-slate-700">Rows:</label>
        <select
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:outline-none focus:border-slate-400"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
        >
          {[10, 25, 50, 100].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-50"
          onClick={onPrev}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <div className="flex items-center gap-1">
          {pages.slice(Math.max(0, currentPage - 3), Math.min(totalPages, currentPage + 2)).map((p) => (
            <button
              key={p}
              onClick={() => onGoTo(p)}
              className={
                p === currentPage
                  ? "rounded-lg bg-slate-900 text-white px-3 py-2 text-sm"
                  : "rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
              }
            >
              {p}
            </button>
          ))}
        </div>

        <button
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-50"
          onClick={onNext}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

