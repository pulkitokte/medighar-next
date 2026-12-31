import { cn } from "@/shared/lib/cn.js";

const SORT_OPTIONS = [
  { key: "newest", label: "Newest" },
  { key: "highest-rated", label: "Highest Rated" },
  { key: "name-asc", label: "Name (A-Z)" },
  { key: "name-desc", label: "Name (Z-A)" },
];

function PharmacySort({ value, onChange }) {
  // The label and the options share one wrapping row, so on a phone the
  // label stays beside the first option instead of taking its own line.
  // The active option is a soft lavender fill with dark violet text.
  return (
    <div
      role="group"
      aria-label="Sort pharmacies"
      className="flex w-full flex-wrap items-center gap-2 sm:justify-end"
    >
      <span className="mr-1 text-sm font-medium text-slate-700">Sort by</span>
      {SORT_OPTIONS.map((option) => {
        const isActive = value === option.key;

        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.key)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
              isActive
                ? "border-violet-300 bg-violet-100 text-violet-900 shadow-sm"
                : "border-slate-200 bg-white text-slate-700 hover:border-violet-200 hover:bg-violet-50",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default PharmacySort;
