import { useNavigate } from "react-router-dom";
import { BadgeCheck, Star, MapPin, Clock, Truck, Store } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import Button from "@/shared/components/ui/Button.jsx";
import SaveButton from "@/shared/components/ui/SaveButton.jsx";

function MetaItem({ icon: Icon, iconClassName, children }) {
  return (
    <div className="flex min-w-0 items-start gap-1.5">
      <Icon
        className={cn("mt-0.5 h-4 w-4 shrink-0", iconClassName)}
        aria-hidden="true"
      />
      <span className="min-w-0 break-words">{children}</span>
    </div>
  );
}

function PharmacyCard({ pharmacy, className }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/pharmacy/${pharmacy.id}`);
  };

  const visibleServices = (pharmacy.services ?? []).slice(0, 2);

  // The card is informational, so hover only changes the border and shadow
  // (no lift).
  return (
    <div
      className={cn(
        "relative flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-5 lg:p-6",
        "transition-[box-shadow,border-color] duration-200 hover:border-violet-200 hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]",
        className,
      )}
    >
      <SaveButton
        type="pharmacy"
        id={pharmacy.id}
        accent="lavender"
        className="absolute right-3 top-3 sm:right-4 sm:top-4"
      />

      <div className="flex items-start gap-3 pr-10 sm:gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-violet-50 ring-1 ring-inset ring-violet-100 sm:h-14 sm:w-14">
          <Store className="h-6 w-6 text-violet-700" aria-hidden="true" />
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="min-w-0 break-words text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
            {pharmacy.name}
          </h3>
          {/* The badge and the type share one row under the name, so a long
              name never pushes the badge onto a line of its own. */}
          <div className="flex flex-wrap items-center gap-2">
            {pharmacy.licenseVerified && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800 ring-1 ring-inset ring-emerald-100">
                <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                Verified
              </span>
            )}
            <span className="inline-flex max-w-full items-center rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-800 ring-1 ring-inset ring-violet-100">
              <span className="break-words">{pharmacy.type}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <MetaItem icon={Star} iconClassName="fill-amber-400 text-amber-400">
          {pharmacy.rating.toFixed(1)} rating
        </MetaItem>
        <MetaItem icon={MapPin} iconClassName="text-slate-400">
          {pharmacy.city}
        </MetaItem>
        <MetaItem icon={Clock} iconClassName="text-slate-400">
          {pharmacy.open24Hours ? "Open 24/7" : pharmacy.timings}
        </MetaItem>
        <MetaItem icon={Truck} iconClassName="text-slate-400">
          {pharmacy.homeDelivery ? "Delivery Available" : "In-Store Only"}
        </MetaItem>
      </div>

      {visibleServices.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {visibleServices.map((service) => (
            <span
              key={service}
              className="inline-flex max-w-full items-center rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200"
            >
              <span className="break-words">{service}</span>
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-1">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={handleViewDetails}
          className="rounded-full border-slate-200 text-slate-700 hover:border-violet-200 hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
        >
          View Pharmacy
        </Button>
      </div>
    </div>
  );
}

export default PharmacyCard;
