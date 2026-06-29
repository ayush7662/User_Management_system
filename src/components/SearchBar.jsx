export default function SearchBar({ value, onChange, placeholder = "Search by name or email" }) {

  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔎</span>
      <input
        className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2.5 text-sm shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

