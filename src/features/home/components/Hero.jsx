import {
  Search,
  Leaf,
  HeartPulse,
  ShieldCheck,
  Pill,
  Plus,
  FileText,
  Bell,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import Button from "@/shared/components/ui/Button.jsx";
import { cn } from "@/shared/lib/cn.js";
import { useMedicalProfile } from "@/hooks/useMedicalProfile.js";
import { useHomeStats } from "@/hooks/useHomeStats.js";
import { requestGlobalSearchOpen } from "@/hooks/useGlobalSearch.js";
import ButtonLink from "@/features/home/components/ButtonLink.jsx";
import { QUICK_ACTIONS } from "@/data/home/hero.js";

// Existing routes for the quick-action chips (see AppRoutes.jsx).
const QUICK_ACTION_ROUTES = {
  Doctors: "/doctors",
  Medicines: "/medicines",
  Diseases: "/diseases",
  Pharmacy: "/pharmacy",
};

// The floating decorations stop for BOTH reduced-motion signals: the
// operating system setting (motion-reduce) and the in-app preference
// (MainLayout writes data-reduced-motion="true" on the root element). The
// trailing "!" is needed because the float classes in globals.css are
// unlayered CSS, which would otherwise win over Tailwind's layered utilities.
const FLOAT_REDUCED =
  "motion-reduce:animate-none! [:root[data-reduced-motion=true]_&]:animate-none!";

const STAT_ITEMS = [
  {
    key: "doctors",
    label: "Doctors",
    tone: "border-sky-100 bg-sky-50 text-sky-800",
  },
  {
    key: "medicines",
    label: "Medicines",
    tone: "border-lime-100 bg-lime-50 text-lime-800",
  },
  {
    key: "diseases",
    label: "Diseases",
    tone: "border-amber-100 bg-amber-50 text-amber-800",
  },
  {
    key: "pharmacies",
    label: "Pharmacies",
    tone: "border-violet-100 bg-violet-50 text-violet-800",
  },
];

function getGreeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function GreetingBadge() {
  const { profile } = useMedicalProfile();
  const firstName = profile?.fullName?.trim().split(" ")[0];
  const greeting = getGreeting(new Date().getHours());

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-4 py-1.5 text-sm font-medium text-emerald-800 shadow-sm">
      {greeting}
      {firstName ? `, ${firstName}` : ""}
      <span aria-hidden="true">{"\u{1F44B}"}</span>
    </span>
  );
}

function QuickActionPill({ label }) {
  const to = QUICK_ACTION_ROUTES[label];

  if (!to) return null;

  return (
    <Link
      to={to}
      aria-label={`Explore ${label}`}
      className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 motion-safe:hover:-translate-y-0.5"
    >
      {label}
    </Link>
  );
}

/**
 * Hero search. Submitting (Enter or the Search button) opens the existing
 * global Command Palette with the typed text, which searches the same
 * doctors/medicines/diseases/pharmacies index used everywhere else.
 */
function HeroSearch() {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    requestGlobalSearchOpen(query.trim());
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="w-full max-w-xl">
      <div className="flex w-full items-center gap-2 rounded-full border border-slate-300 bg-white p-2 shadow-sm transition-shadow duration-200 hover:shadow-md focus-within:border-emerald-400 focus-within:shadow-md focus-within:ring-2 focus-within:ring-emerald-100">
        <Search
          className="ml-3 hidden h-5 w-5 shrink-0 text-slate-500 sm:block"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search doctors, diseases, medicines"
          placeholder="Search doctors, diseases, medicines..."
          className="h-11 w-full min-w-0 bg-transparent pl-3 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none sm:pl-0 sm:text-base"
        />
        {/* Icon-only on phones so the submit control is always visible and
            the input keeps enough room; text label from sm upwards. */}
        <Button
          type="submit"
          size="md"
          aria-label="Search"
          className="shrink-0 rounded-full bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 max-sm:w-10 max-sm:px-0"
        >
          <Search className="h-4 w-4 sm:hidden" aria-hidden="true" />
          <span className="hidden sm:inline">Search</span>
        </Button>
      </div>
    </form>
  );
}

function CatalogueStats() {
  const stats = useHomeStats();

  return (
    <div className="flex flex-col gap-4">
      <ul
        aria-label="Entries in the Medighar catalogue"
        className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
      >
        {STAT_ITEMS.map((item) => (
          <li
            key={item.key}
            className={cn(
              "flex flex-col items-center gap-1 rounded-2xl border px-4 py-5 text-center",
              item.tone,
            )}
          >
            <span className="text-3xl font-semibold tracking-tight">
              {stats[item.key]}
            </span>
            <span className="text-sm font-medium text-slate-700">
              {item.label}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-center text-xs text-slate-600">
        Entries currently in the Medighar catalogue.
      </p>
    </div>
  );
}

function DecorativeIcon({ Icon, className, iconClassName }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute flex items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-slate-200/60",
        FLOAT_REDUCED,
        className,
      )}
    >
      <Icon className={iconClassName} />
    </span>
  );
}

function PreviewTile({ Icon, title, text, tone }) {
  return (
    <div className={cn("flex flex-col gap-2 rounded-xl p-3", tone.bg)}>
      <Icon className={cn("h-4 w-4", tone.icon)} aria-hidden="true" />
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="text-xs leading-snug text-slate-600">{text}</p>
      </div>
    </div>
  );
}

function HeroIllustration() {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-md items-center justify-center py-10 lg:py-0">
      <div
        className="absolute h-80 w-80 rounded-full bg-gradient-to-br from-emerald-100/60 via-sky-100/40 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Decorative healthcare graphics. CSS-animated; stopped by both
          reduced-motion signals (see FLOAT_REDUCED). */}
      <DecorativeIcon
        Icon={Leaf}
        className="animate-float-slow -left-6 top-4 h-11 w-11 text-emerald-600"
        iconClassName="h-5 w-5"
      />
      <DecorativeIcon
        Icon={Plus}
        className="animate-float-medium -right-2 top-16 h-9 w-9 text-sky-600"
        iconClassName="h-4 w-4"
      />
      <DecorativeIcon
        Icon={ShieldCheck}
        className="animate-float-fast bottom-8 -left-4 h-11 w-11 text-violet-600"
        iconClassName="h-5 w-5"
      />
      <DecorativeIcon
        Icon={Pill}
        className="animate-float-slow bottom-0 right-0 h-9 w-9 text-amber-600"
        iconClassName="h-4 w-4"
      />
      <span
        aria-hidden="true"
        className={cn(
          "animate-float-medium absolute right-10 top-0 h-3 w-3 rounded-full bg-emerald-300/70",
          FLOAT_REDUCED,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "animate-float-fast absolute left-10 bottom-16 h-2.5 w-2.5 rounded-full bg-sky-300/70",
          FLOAT_REDUCED,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "animate-float-slow absolute left-0 top-1/2 h-2 w-2 rounded-full bg-amber-300/70",
          FLOAT_REDUCED,
        )}
      />

      {/* Illustrative preview card. It does not show real or live data. */}
      <div className="relative flex w-full max-w-[18rem] flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm">
            <HeartPulse className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Your health, organized
            </p>
            <p className="text-xs text-slate-600">Illustrative preview</p>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 p-4">
          <svg viewBox="0 0 200 50" className="h-12 w-full" aria-hidden="true">
            <polyline
              points="0,25 30,25 42,10 54,42 66,5 78,40 90,25 200,25"
              fill="none"
              stroke="#047857"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <PreviewTile
            Icon={FileText}
            title="Records"
            text="Keep them in one place"
            tone={{ bg: "bg-emerald-50", icon: "text-emerald-700" }}
          />
          <PreviewTile
            Icon={Bell}
            title="Reminders"
            text="Track medicine doses"
            tone={{ bg: "bg-sky-50", icon: "text-sky-700" }}
          />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <Section
      paddingY="pt-10 pb-16 sm:pt-14 sm:pb-24"
      className="relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-sky-50/60 to-amber-50" />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-100/50 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full bg-sky-100/40 blur-3xl" />
        <div className="absolute -bottom-32 right-10 h-96 w-96 rounded-full bg-amber-100/50 blur-3xl" />
      </div>

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-[0_40px_80px_-40px_rgba(15,23,42,0.22),0_16px_32px_-16px_rgba(15,23,42,0.1)] sm:rounded-[2.5rem] sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[55%_45%] lg:gap-10">
            <div className="flex flex-col items-center gap-6 text-center sm:gap-7 lg:items-start lg:text-left">
              <GreetingBadge />

              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
                <span className="block">Your Health,</span>
                <span className="block bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-600 bg-clip-text text-transparent">
                  Our Priority
                </span>
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                Explore diseases, browse medicines, and find doctors and
                pharmacies &mdash; all in one calm, unified space.
              </p>

              <HeroSearch />

              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                {QUICK_ACTIONS.map((action) => (
                  <QuickActionPill key={action} label={action} />
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <ButtonLink
                  href="#healthcare-systems"
                  size="lg"
                  className="rounded-full bg-gradient-to-r from-emerald-700 to-teal-700 shadow-lg shadow-emerald-900/15 hover:from-emerald-800 hover:to-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  Explore Healthcare
                </ButtonLink>
                <ButtonLink
                  to="/doctors"
                  variant="ghost"
                  size="lg"
                  className="rounded-full border border-slate-300 bg-white/70 text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  Find Doctors
                </ButtonLink>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            >
              <HeroIllustration />
            </motion.div>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-8">
            <CatalogueStats />
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

export default Hero;