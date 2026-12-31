import { Truck } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import FilterSelect from "@/shared/components/ui/FilterSelect.jsx";
import { PHARMACY_TYPES } from "@/data/pharmacy/services.js";
import { PHARMACIES } from "@/data/pharmacy/pharmacies.js";

const CITY_OPTIONS = [
  "All",
  ...new Set(PHARMACIES.map((pharmacy) => pharmacy.city)),
];

function PharmacyFilters({ value, onChange }) {
  const handleFieldChange = (field) => (fieldValue) => {
    onChange({ ...value, [field]: fieldValue });
  };

  const toggleHomeDelivery = () => {
    onChange({ ...value, homeDeliveryOnly: !value.homeDeliveryOnly });
  };

  // Phones: Type beside City, with the toggle on its own full-width row.
  // From sm: one row, with the two selects sharing the space and the toggle
  // sized to its label (the selects used to shrink to just "All").
  return (
    <div className="grid w-full grid-cols-2 items-end gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))_auto] sm:gap-4">
      <FilterSelect
        label="Type"
        value={value.type}
        options={["All", ...PHARMACY_TYPES]}
        onChange={handleFieldChange("type")}
        accent="lavender"
      />
      <FilterSelect
        label="City"
        value={value.city}
        options={CITY_OPTIONS}
        onChange={handleFieldChange("city")}
        accent="lavender"
      />

      <button
        type="button"
        aria-pressed={value.homeDeliveryOnly}
        onClick={toggleHomeDelivery}
        className={cn(
          "col-span-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors duration-200 sm:col-span-1 sm:w-auto",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
          value.homeDeliveryOnly
            ? "border-violet-300 bg-violet-100 text-violet-900"
            : "border-slate-200 bg-white text-slate-700 hover:border-violet-200 hover:bg-violet-50",
        )}
      >
        <Truck className="h-4 w-4" aria-hidden="true" />
        Home Delivery
      </button>
    </div>
  );
}

export default PharmacyFilters;
