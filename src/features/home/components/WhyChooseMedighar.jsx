import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import SectionHeading from "@/features/home/components/SectionHeading.jsx";
import { cn } from "@/shared/lib/cn.js";
import { FEATURES } from "@/data/home/whyChoose.js";

/**
 * Six restrained pastel accents cycled across the cards, from the module
 * colour language. Keyed by index so the FEATURES data file stays
 * presentation-free. Every class is a complete literal so Tailwind can
 * generate it.
 */
const FEATURE_TONES = [
  { bar: "bg-sky-300", iconBg: "bg-sky-50 ring-sky-100", iconText: "text-sky-700" },
  { bar: "bg-lime-300", iconBg: "bg-lime-50 ring-lime-100", iconText: "text-lime-800" },
  { bar: "bg-amber-300", iconBg: "bg-amber-50 ring-amber-100", iconText: "text-amber-800" },
  { bar: "bg-violet-300", iconBg: "bg-violet-50 ring-violet-100", iconText: "text-violet-700" },
  { bar: "bg-emerald-300", iconBg: "bg-emerald-50 ring-emerald-100", iconText: "text-emerald-700" },
  { bar: "bg-indigo-300", iconBg: "bg-indigo-50 ring-indigo-100", iconText: "text-indigo-700" },
];

/**
 * The cards are informational, so they are deliberately not interactive
 * (no hover lift or pointer cursor). White surface, soft border and shadow,
 * with a short pastel accent bar and a tinted icon tile.
 */
function FeatureCard({ feature, tone }) {
  const Icon = feature.icon;

  return (
    <li className="relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-7">
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-7 top-0 h-1 rounded-b-full",
          tone.bar,
        )}
      />

      <span
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset",
          tone.iconBg,
        )}
      >
        <Icon className={cn("h-6 w-6", tone.iconText)} aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          {feature.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          {feature.description}
        </p>
      </div>
    </li>
  );
}

function WhyChooseMedighar() {
  return (
    <Section paddingY="py-20 sm:py-28" className="bg-white">
      <Container className="flex flex-col items-center gap-12 sm:gap-14">
        <SectionHeading
          title="Why Choose Medighar"
          subtitle="Tools for exploring health information and keeping your care organized."
        />

        <ul className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              tone={FEATURE_TONES[index % FEATURE_TONES.length]}
            />
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export default WhyChooseMedighar;