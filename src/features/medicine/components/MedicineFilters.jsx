import { ShieldCheck } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import FilterSelect from "@/shared/components/ui/FilterSelect.jsx";
import { MEDICINE_CATEGORIES } from "@/data/medicines/categories.js";
import { MEDICINES } from "@/data/medicines/medicines.js";

const DOSAGE_FORM_OPTIONS = [
  "All",
  ...new Set(MEDICINES.map((medicine) => medicine.dosageForm)),
];

function MedicineFilters({ value, onChange }) {
  const handleFieldChange = (field) => (fieldValue) => {
    onChange({ ...value, [field]: fieldValue });
  };

  const togglePrescription = () => {
    onChange({ ...value, prescriptionOnly: !value.prescriptionOnly });
  };

  // Phones: Category on its own row, then Dosage Form beside the toggle.
  // From sm: one row, with the two selects sharing the space and the toggle
  // sized to its label.
  return (
    <div className="grid w-full grid-cols-2 items-end gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))_auto] sm:gap-4">
      <div className="col-span-2 sm:col-span-1">
        <FilterSelect
          label="Category"
          value={value.category}
          options={["All", ...MEDICINE_CATEGORIES]}
          onChange={handleFieldChange("category")}
          accent="emerald"
        />
      </div>
      <FilterSelect
        label="Dosage Form"
        value={value.dosageForm}
        options={DOSAGE_FORM_OPTIONS}
        onChange={handleFieldChange("dosageForm")}
        accent="emerald"
      />

      <button
        type="button"
        aria-pressed={value.prescriptionOnly}
        onClick={togglePrescription}
        className={cn(
          "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors duration-200 sm:w-auto",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600",
          value.prescriptionOnly
            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
            : "border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50",
        )}
      >
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        Prescription Only
      </button>
    </div>
  );
}

export default MedicineFilters;
