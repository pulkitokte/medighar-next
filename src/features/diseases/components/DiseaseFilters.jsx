import { Biohazard } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import FilterSelect from "@/shared/components/ui/FilterSelect.jsx";
import { DISEASE_CATEGORIES } from "@/data/diseases/categories.js";

const SEVERITY_OPTIONS = ["All", "Mild", "Moderate", "Severe"];

function DiseaseFilters({ value, onChange }) {
  const handleFieldChange = (field) => (fieldValue) => {
    onChange({ ...value, [field]: fieldValue });
  };

  const toggleContagious = () => {
    onChange({ ...value, contagiousOnly: !value.contagiousOnly });
  };

  // Phones: Category on its own row, then Severity beside the toggle.
  // From sm: one row, with the two selects sharing the space and the toggle
  // sized to its label.
  return (
    <div className="grid w-full grid-cols-2 items-end gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))_auto] sm:gap-4">
      <div className="col-span-2 sm:col-span-1">
        <FilterSelect
          label="Category"
          value={value.category}
          options={["All", ...DISEASE_CATEGORIES]}
          onChange={handleFieldChange("category")}
          accent="amber"
        />
      </div>
      <FilterSelect
        label="Severity"
        value={value.severity}
        options={SEVERITY_OPTIONS}
        onChange={handleFieldChange("severity")}
        accent="amber"
      />

      <button
        type="button"
        aria-pressed={value.contagiousOnly}
        onClick={toggleContagious}
        className={cn(
          "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors duration-200 sm:w-auto",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600",
          value.contagiousOnly
            ? "border-amber-200 bg-amber-50 text-amber-800"
            : "border-slate-200 bg-white text-slate-700 hover:border-amber-200 hover:bg-amber-50",
        )}
      >
        <Biohazard className="h-4 w-4" aria-hidden="true" />
        Contagious Only
      </button>
    </div>
  );
}

export default DiseaseFilters;
