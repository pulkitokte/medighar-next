import { useNavigate } from "react-router-dom";
import { BadgeCheck, Star, Clock, MapPin, IndianRupee } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import Button from "@/shared/components/ui/Button.jsx";
import SaveButton from "@/shared/components/ui/SaveButton.jsx";
import { useDoctorReviews } from "@/hooks/useDoctorReviews.js";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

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

function DoctorCard({ doctor, className }) {
  const navigate = useNavigate();
  const { stats } = useDoctorReviews(doctor.id);

  const handleViewProfile = () => {
    navigate(`/doctors/${doctor.id}`);
  };

  const handleBookAppointment = () => {
    navigate(`/appointments/book/${doctor.id}`);
  };

  const ratingLabel =
    stats.total > 0
      ? `${stats.average.toFixed(1)} (${stats.total} review${stats.total === 1 ? "" : "s"})`
      : `${doctor.rating.toFixed(1)} rating`;

  return (
    // "@container" lets the action row below react to the card's own width
    // (not the viewport), so the two buttons sit side by side only when
    // there is genuinely room for both labels.
    <div
      className={cn(
        "@container relative flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-5 lg:p-6",
        "transition-[transform,box-shadow,border-color] duration-200 hover:border-emerald-200 hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)]",
        "motion-safe:hover:-translate-y-0.5 [:root[data-reduced-motion=true]_&]:hover:translate-y-0",
        className,
      )}
    >
      <SaveButton
        type="doctor"
        id={doctor.id}
        accent="emerald"
        className="absolute right-3 top-3 sm:right-4 sm:top-4"
      />

      <div className="flex items-start gap-3 sm:gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-50 text-lg font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-100 sm:h-16 sm:w-16">
          {doctor.initials}
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5 pr-10">
          <div className="flex items-start gap-1.5">
            <h3 className="min-w-0 break-words text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
              {doctor.name}
            </h3>
            {doctor.verified && (
              <BadgeCheck
                role="img"
                aria-label="Verified doctor"
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 sm:mt-1"
              />
            )}
          </div>
          <p className="break-words text-sm leading-snug text-slate-600">
            {doctor.qualification}
          </p>
          <span className="inline-flex w-fit max-w-full items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-100">
            <span className="break-words">{doctor.specialty}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <MetaItem icon={Clock} iconClassName="text-slate-400">
          {doctor.experienceYears} yrs experience
        </MetaItem>
        <MetaItem
          icon={Star}
          iconClassName="fill-amber-400 text-amber-400"
        >
          {ratingLabel}
        </MetaItem>
        <MetaItem icon={IndianRupee} iconClassName="text-slate-400">
          {doctor.fee} consultation
        </MetaItem>
        <MetaItem icon={MapPin} iconClassName="text-slate-400">
          {doctor.city}
        </MetaItem>
      </div>

      <div className="mt-auto grid grid-cols-1 gap-2 @[20rem]:grid-cols-2">
        <Button
          fullWidth
          onClick={handleBookAppointment}
          className={cn(
            "rounded-full bg-emerald-700 hover:bg-emerald-800",
            FOCUS_RING,
          )}
        >
          Book Appointment
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={handleViewProfile}
          className={cn(
            "rounded-full border-slate-200 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50",
            FOCUS_RING,
          )}
        >
          View Profile
        </Button>
      </div>
    </div>
  );
}

export default DoctorCard;