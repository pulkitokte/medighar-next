import { useNavigate } from "react-router-dom";
import { ShieldCheck, Layers, Tag, Building2, Beaker } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import Button from "@/shared/components/ui/Button.jsx";
import SaveButton from "@/shared/components/ui/SaveButton.jsx";
import CompareButton from "@/features/medicine/components/CompareButton.jsx";

function MedicineCard({ medicine, className }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/medicines/${medicine.id}`);
  };

  return (
    // "@container" lets the action row react to the card's own width, so the
    // two buttons share a row only when there is room for both labels.
    // The card is informational, so hover only changes the border and shadow
    // (no lift).
    <div
      className={cn(
        "@container relative flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-5 lg:p-6",
        "transition-[box-shadow,border-color] duration-200 hover:border-emerald-200 hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]",
        className,
      )}
    >
      <SaveButton
        type="medicine"
        id={medicine.id}
        accent="emerald"
        className="absolute right-3 top-3 sm:right-4 sm:top-4"
      />

      <div className="flex items-start gap-3 pr-10 sm:gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lime-100 to-lime-50 ring-1 ring-inset ring-lime-100 sm:h-14 sm:w-14">
          <Beaker className="h-6 w-6 text-lime-700" aria-hidden="true" />
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="min-w-0 break-words text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
              {medicine.name}
            </h3>
            {medicine.prescriptionRequired && (
              <span
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-inset ring-amber-100"
                title="Prescription required"
              >
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                <span aria-hidden="true">Rx</span>
                <span className="sr-only">Prescription required</span>
              </span>
            )}
          </div>
          <p className="break-words text-sm leading-snug text-slate-600">
            {medicine.genericName}
          </p>
          <p className="break-words text-sm font-medium text-emerald-800">
            {medicine.brand}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-100">
          <Tag className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="break-words">{medicine.category}</span>
        </span>
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200">
          <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="break-words">{medicine.dosageForm}</span>
        </span>
        <span className="inline-flex max-w-full items-center rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200">
          <span className="break-words">{medicine.strength}</span>
        </span>
      </div>

      <div className="flex items-start gap-1.5 text-sm text-slate-600">
        <Building2
          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
          aria-hidden="true"
        />
        <span className="min-w-0 break-words">{medicine.manufacturer}</span>
      </div>

      <div className="mt-auto grid grid-cols-1 gap-2 @[20rem]:grid-cols-2">
        <CompareButton medicineId={medicine.id} />
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={handleViewDetails}
          className="rounded-full border-slate-200 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          View Details
        </Button>
      </div>
    </div>
  );
}

export default MedicineCard;
