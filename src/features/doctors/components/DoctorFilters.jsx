import { BadgeCheck } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import FilterSelect from "@/shared/components/ui/FilterSelect.jsx";
import { SPECIALTIES } from "@/data/doctors/specialties.js";
import { DOCTORS } from "@/data/doctors/doctors.js";

const EXPERIENCE_OPTIONS = ["All", "0-5 yrs", "5-10 yrs", "10+ yrs"];
const GENDER_OPTIONS = ["All", "Male", "Female"];
const CITY_OPTIONS = ["All", ...new Set(DOCTORS.map((doctor) => doctor.city))];

function DoctorFilters({ value, onChange }) {
  const handleFieldChange = (field) => (fieldValue) => {
    onChange({ ...value, [field]: fieldValue });
  };

  const toggleVerified = () => {
    onChange({ ...value, verifiedOnly: !value.verifiedOnly });
  };

  // Phones: two columns, with Specialty (the longest labels) on its own
  // row, so Experience/Location and Gender/Verified pair up. From sm:
  // three columns. From lg: one row of four selects plus the toggle.
  return (
    <div className="grid w-full grid-cols-2 items-end gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
      <div className="col-span-2 sm:col-span-1">
        <FilterSelect
          label="Specialty"
          value={value.specialty}
          options={["All", ...SPECIALTIES]}
          onChange={handleFieldChange("specialty")}
        />
      </div>
      <FilterSelect
        label="Experience"
        value={value.experience}
        options={EXPERIENCE_OPTIONS}
        onChange={handleFieldChange("experience")}
      />
      <FilterSelect
        label="Location"
        value={value.location}
        options={CITY_OPTIONS}
        onChange={handleFieldChange("location")}
      />
      <FilterSelect
        label="Gender"
        value={value.gender}
        options={GENDER_OPTIONS}
        onChange={handleFieldChange("gender")}
      />

      <button
        type="button"
        aria-pressed={value.verifiedOnly}
        onClick={toggleVerified}
        className={cn(
          "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors duration-200 lg:w-auto",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600",
          value.verifiedOnly
            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
            : "border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50",
        )}
      >
        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
        Verified Only
      </button>
    </div>
  );
}

export default DoctorFilters;
