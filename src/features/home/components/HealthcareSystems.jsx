import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import SectionHeading from "@/features/home/components/SectionHeading.jsx";
import { cn } from "@/shared/lib/cn.js";
import { HEALTHCARE_SYSTEMS } from "@/data/home/healthcareSystems.js";

/**
 * Pastel tone tokens per healthcare system, keyed by system name so the
 * existing HEALTHCARE_SYSTEMS data file never needs to change. The cards
 * are informational (not interactive), so they have no hover lift.
 */
const SYSTEM_TONES = {
  Allopathy: {
    surface: "bg-sky-50/70 border-sky-100",
    iconBg: "bg-sky-100",
    iconText: "text-sky-700",
    tagBg: "bg-sky-100",
    tagText: "text-sky-800",
  },
  Ayurveda: {
    surface: "bg-lime-50/70 border-lime-100",
    iconBg: "bg-lime-100",
    iconText: "text-lime-800",
    tagBg: "bg-lime-100",
    tagText: "text-lime-800",
  },
  Homeopathy: {
    surface: "bg-violet-50/70 border-violet-100",
    iconBg: "bg-violet-100",
    iconText: "text-violet-700",
    tagBg: "bg-violet-100",
    tagText: "text-violet-800",
  },
  Naturopathy: {
    surface: "bg-amber-50/70 border-amber-100",
    iconBg: "bg-amber-100",
    iconText: "text-amber-800",
    tagBg: "bg-amber-100",
    tagText: "text-amber-800",
  },
};

function HealthcareSystemCard({ system }) {
  const Icon = system.icon;
  const tone = SYSTEM_TONES[system.name] ?? SYSTEM_TONES.Allopathy;

  return (
    <li
      className={cn(
        "flex h-full flex-col gap-5 rounded-3xl border p-6 shadow-sm sm:p-7",
        tone.surface,
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            tone.iconBg,
          )}
        >
          <Icon className={cn("h-5 w-5", tone.iconText)} aria-hidden="true" />
        </span>
      </span>

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          {system.name}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          {system.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {system.tags.map((tag) => (
          <span
            key={tag}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium",
              tone.tagBg,
              tone.tagText,
            )}
          >
            {tag}
          </span>
        ))}
      </div>
    </li>
  );
}

function HealthcareSystems() {
  return (
    <Section paddingY="py-20 sm:py-28" className="bg-white">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          id="healthcare-systems"
          title="Explore Healthcare Systems"
          subtitle="A short introduction to four approaches to healthcare. This is general information, not medical advice."
        />

        {/* Four columns only from xl: at lg the container is about 960px, which
            would leave each card roughly 160px of text width. */}
        <ul className="grid w-full grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {HEALTHCARE_SYSTEMS.map((system) => (
            <HealthcareSystemCard key={system.name} system={system} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export default HealthcareSystems;
