import { Check } from "lucide-react";
import { motion } from "framer-motion";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import ButtonLink from "@/features/home/components/ButtonLink.jsx";
import SectionHeading from "@/features/home/components/SectionHeading.jsx";
import { cn } from "@/shared/lib/cn.js";
import { SERVICES } from "@/data/home/featuredServices.js";

// Existing routes for each service (see AppRoutes.jsx).
const SERVICE_ROUTES = {
  doctors: "/doctors",
  medicines: "/medicines",
  diseases: "/diseases",
  pharmacy: "/pharmacy",
};

/**
 * Module colour language: Doctors sky, Medicines pista (lime), Diseases
 * amber (matching the Diseases pages), Pharmacy lavender (violet). Keyed by
 * service.key so the SERVICES data file stays presentation-free. Button
 * shades are chosen for readable white text. Every class is a complete
 * literal so Tailwind can generate it.
 */
const SERVICE_TONES = {
  doctors: {
    panel: "from-sky-100 via-sky-50 to-white",
    iconBg: "bg-sky-700",
    bullet: "text-sky-700",
    bulletBg: "bg-sky-50",
    button: "bg-sky-700 hover:bg-sky-800 focus-visible:outline-sky-700",
    blobA: "bg-sky-200/50",
    blobB: "bg-sky-100/60",
  },
  medicines: {
    panel: "from-lime-100 via-lime-50 to-white",
    iconBg: "bg-lime-700",
    bullet: "text-lime-800",
    bulletBg: "bg-lime-50",
    button: "bg-lime-700 hover:bg-lime-800 focus-visible:outline-lime-700",
    blobA: "bg-lime-200/50",
    blobB: "bg-lime-100/60",
  },
  diseases: {
    panel: "from-amber-100 via-amber-50 to-white",
    iconBg: "bg-amber-700",
    bullet: "text-amber-800",
    bulletBg: "bg-amber-50",
    button: "bg-amber-700 hover:bg-amber-800 focus-visible:outline-amber-700",
    blobA: "bg-amber-200/50",
    blobB: "bg-amber-100/60",
  },
  pharmacy: {
    panel: "from-violet-100 via-violet-50 to-white",
    iconBg: "bg-violet-700",
    bullet: "text-violet-700",
    bulletBg: "bg-violet-50",
    button: "bg-violet-700 hover:bg-violet-800 focus-visible:outline-violet-700",
    blobA: "bg-violet-200/50",
    blobB: "bg-violet-100/60",
  },
};

function ServiceIllustration({ service, tone }) {
  const Icon = service.icon;

  return (
    <div
      className={cn(
        "relative flex h-52 w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br p-8 ring-1 ring-inset ring-slate-900/5 sm:h-64 lg:h-full lg:min-h-[17rem]",
        tone.panel,
      )}
    >
      <div
        className={cn(
          "absolute -left-6 -top-6 h-24 w-24 rounded-full blur-2xl",
          tone.blobA,
        )}
        aria-hidden="true"
      />
      <div
        className={cn(
          "absolute -bottom-8 -right-8 h-28 w-28 rounded-full blur-2xl",
          tone.blobB,
        )}
        aria-hidden="true"
      />

      <div className="relative flex h-28 w-28 items-center justify-center rounded-[1.5rem] bg-white shadow-lg shadow-slate-900/10">
        <span
          className={cn(
            "flex h-16 w-16 items-center justify-center rounded-2xl text-white",
            tone.iconBg,
          )}
        >
          <Icon className="h-8 w-8" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

function ServiceContent({ service, tone, titleId }) {
  return (
    <div className="flex flex-col gap-5">
      <h3
        id={titleId}
        className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
      >
        {service.title}
      </h3>
      <p className="max-w-xl text-base leading-relaxed text-slate-600">
        {service.description}
      </p>

      <ul className="flex flex-col gap-3">
        {service.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
          >
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                tone.bulletBg,
              )}
            >
              <Check
                className={cn("h-3.5 w-3.5", tone.bullet)}
                aria-hidden="true"
              />
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {SERVICE_ROUTES[service.key] && (
        <div className="pt-1">
          <ButtonLink
            to={SERVICE_ROUTES[service.key]}
            className={cn(
              "rounded-full text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:w-full",
              tone.button,
            )}
          >
            {service.cta}
          </ButtonLink>
        </div>
      )}
    </div>
  );
}

function ServiceRow({ service, reversed }) {
  const tone = SERVICE_TONES[service.key] ?? SERVICE_TONES.doctors;
  const titleId = `featured-service-${service.key}`;

  return (
    <article
      aria-labelledby={titleId}
      className="grid grid-cols-1 gap-6 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:gap-8 sm:p-8 lg:grid-cols-2 lg:items-stretch lg:gap-12"
    >
      <motion.div
        initial={{ opacity: 0, x: reversed ? 24 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(reversed && "lg:order-2")}
      >
        <ServiceIllustration service={service} tone={tone} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reversed ? -24 : 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className={cn("flex flex-col justify-center", reversed && "lg:order-1")}
      >
        <ServiceContent service={service} tone={tone} titleId={titleId} />
      </motion.div>
    </article>
  );
}

function FeaturedServices() {
  return (
    <Section
      paddingY="py-20 sm:py-28"
      className="overflow-hidden bg-slate-50"
    >
      <Container className="flex flex-col items-center gap-12 sm:gap-14">
        <SectionHeading
          title="Explore the Catalogue"
          subtitle="Four areas to browse, each with its own filters and detail pages."
        />

        <div className="flex w-full flex-col gap-6 sm:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceRow
              key={service.key}
              service={service}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default FeaturedServices;