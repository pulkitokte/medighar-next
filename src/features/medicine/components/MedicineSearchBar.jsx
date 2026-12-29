import { Search } from "lucide-react";

function MedicineSearchBar({
  value,
  onChange,
  placeholder = "Search medicines by name or brand...",
}) {
  return (
    <div className="flex w-full items-center gap-3 rounded-full border border-slate-300 bg-white px-4 py-1.5 shadow-sm transition-shadow duration-200 hover:shadow-md focus-within:border-emerald-400 focus-within:shadow-md focus-within:ring-2 focus-within:ring-emerald-100">
      <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search medicines"
        placeholder={placeholder}
        className="h-11 w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none sm:text-base"
      />
    </div>
  );
}

export default MedicineSearchBar;
