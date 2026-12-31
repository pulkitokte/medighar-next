import { cn } from "@/shared/lib/cn.js";

const SORT_OPTIONS = [
  { key: "newest", label: "Newest" },
  { key: "name-asc", label: "Name (A-Z)" },
  { key: "name-desc", label: "Name (Z-A)" },
  { key: "severity", label: "Severity" },
];

function DiseaseSort({ value, onChange }) {
  // The label and the options share one wrapping row, so on a phone the
  // label stays beside the first option instead of taking its own line.
  return (
    <div
      role="group"
      aria-label="Sort diseases"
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
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600",
              isActive
                ? "border-amber-700 bg-amber-700 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-700 hover:border-amber-200 hover:bg-amber-50",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default DiseaseSort;
