import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import ButtonLink from "@/features/home/components/ButtonLink.jsx";
import { useAuth } from "@/hooks/useAuth.js";

function CTA() {
  const { user } = useAuth();

  return (
    <Section paddingY="py-20 sm:py-28" className="bg-slate-50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-5 py-14 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:px-16 sm:py-16"
        >
          <div
            className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-emerald-100/50 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-sky-100/50 blur-3xl"
            aria-hidden="true"
          />

          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-emerald-100">
            <HeartPulse
              className="h-6 w-6 text-emerald-700"
              aria-hidden="true"
            />
          </span>

          <h2 className="relative text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Start exploring Medighar
          </h2>

          <p className="relative max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Browse doctors, medicines, diseases and pharmacies, and keep your
            health information organized in one place.
          </p>

          {/* Stacked, full-width buttons on phones (capped so they do not
              stretch across a wide phone or small tablet); balanced, equal
              minimum width side by side from sm upwards. */}
          <div className="relative flex w-full max-w-sm flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <ButtonLink
              to={user ? "/dashboard" : "/register"}
              size="lg"
              className="w-full rounded-full bg-gradient-to-r from-emerald-700 to-teal-700 shadow-lg shadow-emerald-900/15 hover:from-emerald-800 hover:to-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:w-auto sm:min-w-[11rem]"
            >
              Get Started
            </ButtonLink>
            <ButtonLink
              to="/doctors"
              size="lg"
              variant="outline"
              className="w-full rounded-full border-slate-300 bg-white/80 text-slate-800 hover:border-slate-400 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:w-auto sm:min-w-[11rem]"
            >
              Explore Doctors
            </ButtonLink>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

export default CTA;
