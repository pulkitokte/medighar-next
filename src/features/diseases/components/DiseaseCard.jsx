import { useNavigate } from "react-router-dom";
import { Activity, Stethoscope, ListChecks } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import Button from "@/shared/components/ui/Button.jsx";
import SaveButton from "@/shared/components/ui/SaveButton.jsx";

// Severity keeps its meaning (mild / moderate / severe). A small dot and the
// word itself carry it, so colour is never the only signal. Moderate uses
// orange so it stays distinct from the amber category chip beside it.
const SEVERITY_STYLES = {
  Mild: {
    chip: "bg-emerald-50 text-emerald-800 ring-emerald-100",
    dot: "bg-emerald-500",
  },
  Moderate: {
    chip: "bg-orange-50 text-orange-800 ring-orange-100",
    dot: "bg-orange-500",
  },
  Severe: {
    chip: "bg-rose-50 text-rose-800 ring-rose-100",
    dot: "bg-rose-500",
  },
};

const FALLBACK_SEVERITY = {
  chip: "bg-slate-50 text-slate-700 ring-slate-200",
  dot: "bg-slate-400",
};

function DiseaseCard({ disease, className }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/diseases/${disease.id}`);
  };

  const symptomCount = disease.symptoms?.length ?? 0;
  const severity = SEVERITY_STYLES[disease.severity] ?? FALLBACK_SEVERITY;

  // The card is informational, so hover only changes the border and shadow
  // (no lift).
  return (
    <div
      className={cn(
        "relative flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-5 lg:p-6",
        "transition-[box-shadow,border-color] duration-200 hover:border-amber-200 hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]",
        className,
      )}
    >
      <SaveButton
        type="disease"
        id={disease.id}
        accent="amber"
        className="absolute right-3 top-3 sm:right-4 sm:top-4"
      />

      <div className="flex items-start gap-3 pr-10 sm:gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-orange-50 ring-1 ring-inset ring-amber-100">
          <Activity className="h-6 w-6 text-amber-700" aria-hidden="true" />
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="min-w-0 break-words text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
            {disease.name}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex max-w-full items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-100">
              <span className="break-words">{disease.category}</span>
            </span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
                severity.chip,
              )}
            >
              <span
                className={cn("h-1.5 w-1.5 rounded-full", severity.dot)}
                aria-hidden="true"
              />
              {disease.severity}
            </span>
          </div>
        </div>
      </div>

      <p className="break-words text-sm leading-relaxed text-slate-600">
        {disease.overview}
      </p>

      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200">
          <Stethoscope className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="break-words">{disease.specialty}</span>
        </span>
        {symptomCount > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200">
            <ListChecks className="h-3 w-3 shrink-0" aria-hidden="true" />
            {symptomCount} symptom{symptomCount === 1 ? "" : "s"}
          </span>
        )}
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
            disease.contagious
              ? "bg-amber-50 text-amber-800 ring-amber-100"
              : "bg-slate-50 text-slate-700 ring-slate-200",
          )}
        >
          {disease.contagious ? "Contagious" : "Not Contagious"}
        </span>
      </div>

      <div className="mt-auto pt-1">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={handleViewDetails}
          className="rounded-full border-slate-200 text-slate-700 hover:border-amber-200 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Learn More
        </Button>
      </div>
    </div>
  );
}

export default DiseaseCard;
