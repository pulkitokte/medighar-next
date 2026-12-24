import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import SectionHeading from "@/features/home/components/SectionHeading.jsx";
import { cn } from "@/shared/lib/cn.js";
import { STEPS } from "@/data/home/howItWorks.js";

/**
 * Pastel progression across the four steps: Sky (discovery), Pista
 * (evaluation), Lavender (connection), Emerald (action). Keyed by step
 * number. Every class is a complete literal so Tailwind can generate it
 * (building "hover:" + a variable at runtime never works).
 */
const STEP_TONES = {
  1: {
    surface: "bg-sky-50 border-sky-100 hover:border-sky-300",
    iconBg: "bg-sky-100",
    iconText: "text-sky-700",
    numberBg: "bg-sky-700",
  },
  2: {
    surface: "bg-lime-50 border-lime-100 hover:border-lime-300",
    iconBg: "bg-lime-100",
    iconText: "text-lime-800",
    numberBg: "bg-lime-700",
  },
  3: {
    surface: "bg-violet-50 border-violet-100 hover:border-violet-300",
    iconBg: "bg-violet-100",
    iconText: "text-violet-700",
    numberBg: "bg-violet-700",
  },
  4: {
    surface: "bg-emerald-50 border-emerald-100 hover:border-emerald-300",
    iconBg: "bg-emerald-100",
    iconText: "text-emerald-700",
    numberBg: "bg-emerald-700",
  },
};

function StepCard({ step, isLast }) {
  const Icon = step.icon;
  const tone = STEP_TONES[step.number] ?? STEP_TONES[1];

  return (
    <li className="relative flex flex-col items-center gap-4 lg:items-stretch">
      {/* Vertical connector for the stacked mobile/tablet layout */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[4.5rem] h-[calc(100%+2rem)] w-px -translate-x-1/2 bg-gradient-to-b from-slate-300 to-transparent lg:hidden"
        />
      )}

      <div
        className={cn(
          "relative z-10 flex h-full w-full flex-col items-center gap-4 rounded-3xl border p-7 text-center shadow-sm transition-colors duration-200",
          tone.surface,
        )}
      >
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-2xl text-base font-semibold text-white shadow-sm",
            tone.numberBg,
          )}
        >
          {step.number}
        </div>

        <span
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl",
            tone.iconBg,
          )}
        >
          <Icon className={cn("h-5 w-5", tone.iconText)} aria-hidden="true" />
        </span>

        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          {step.description}
        </p>
      </div>
    </li>
  );
}

function HowItWorks() {
  return (
    <Section paddingY="py-20 sm:py-28" className="bg-slate-50">
      <Container className="flex flex-col items-center gap-16">
        <SectionHeading
          title="How Medighar Works"
          subtitle="A simple journey from searching to taking action, in four easy steps."
        />

        <div className="relative w-full">
          {/* Horizontal connector track for desktop, behind the step numbers */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-[3.25rem] hidden h-px bg-gradient-to-r from-sky-300 via-violet-300 to-emerald-300 lg:block"
          />

          <ol className="grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, index) => (
              <StepCard
                key={step.number}
                step={step}
                isLast={index === STEPS.length - 1}
              />
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

export default HowItWorks;