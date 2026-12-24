import { useCallback, useRef, useState } from "react";
import {
  BookUser,
  ChevronLeft,
  ChevronRight,
  FileText,
  GitCompare,
  Sparkles,
} from "lucide-react";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import ButtonLink from "@/features/home/components/ButtonLink.jsx";
import { cn } from "@/shared/lib/cn.js";
import { useAuth } from "@/hooks/useAuth.js";
import { getRequestedDestination } from "@/services/auth/redirect.js";
import {
  CATEGORY_LABELS,
  getActivePromotions,
} from "@/data/home/promotions.js";

// Evaluated once when the module loads (not during render).
const DEFAULT_SLIDES = getActivePromotions();

// Icon keys used in promotions data. Unknown keys fall back to Sparkles.
const ICONS = {
  compare: GitCompare,
  records: FileText,
  passport: BookUser,
};

/**
 * Pastel tones keyed by the promotion's `tone`. Every class is a complete
 * literal so Tailwind can generate it. Button shades are chosen for
 * readable white text.
 */
const TONES = {
  sky: {
    panel: "from-sky-100 via-sky-50 to-white",
    chip: "bg-sky-50 text-sky-800 ring-sky-100",
    iconBg: "bg-sky-700",
    button: "bg-sky-700 hover:bg-sky-800 focus-visible:outline-sky-700",
  },
  lime: {
    panel: "from-lime-100 via-lime-50 to-white",
    chip: "bg-lime-50 text-lime-800 ring-lime-100",
    iconBg: "bg-lime-700",
    button: "bg-lime-700 hover:bg-lime-800 focus-visible:outline-lime-700",
  },
  amber: {
    panel: "from-amber-100 via-amber-50 to-white",
    chip: "bg-amber-50 text-amber-800 ring-amber-100",
    iconBg: "bg-amber-700",
    button: "bg-amber-700 hover:bg-amber-800 focus-visible:outline-amber-700",
  },
  violet: {
    panel: "from-violet-100 via-violet-50 to-white",
    chip: "bg-violet-50 text-violet-800 ring-violet-100",
    iconBg: "bg-violet-700",
    button:
      "bg-violet-700 hover:bg-violet-800 focus-visible:outline-violet-700",
  },
  emerald: {
    panel: "from-emerald-100 via-emerald-50 to-white",
    chip: "bg-emerald-50 text-emerald-800 ring-emerald-100",
    iconBg: "bg-emerald-700",
    button:
      "bg-emerald-700 hover:bg-emerald-800 focus-visible:outline-emerald-700",
  },
};

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

function Slide({ slide, index, total, isActive }) {
  const { user, loading } = useAuth();
  const tone = TONES[slide.tone] ?? TONES.emerald;
  const Icon = ICONS[slide.iconKey] ?? Sparkles;

  // Only same-site paths are ever linked; anything else renders no button.
  const destination = getRequestedDestination(slide.cta?.to);
  const showSignIn = Boolean(slide.cta?.requiresAuth) && !loading && !user;
  const ctaLabel = showSignIn
    ? (slide.cta.signedOutLabel ?? "Sign in to try it")
    : slide.cta?.label;

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      // Inactive slides are removed from the tab order and the
      // accessibility tree, so their buttons cannot be reached off-screen.
      inert={!isActive}
      className="flex w-full shrink-0 snap-center"
    >
      <article className="grid h-full w-full grid-cols-1 items-center gap-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-8 md:grid-cols-[1.3fr_1fr] md:gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white md:hidden",
                tone.iconBg,
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span
              className={cn(
                "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ring-inset",
                tone.chip,
              )}
            >
              {CATEGORY_LABELS[slide.category] ?? "Highlight"}
            </span>
          </div>

          <h3 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {slide.title}
          </h3>
          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            {slide.description}
          </p>

          {destination && ctaLabel && (
            <div className="pt-1">
              <ButtonLink
                to={destination}
                className={cn(
                  "rounded-full text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:w-full",
                  tone.button,
                )}
              >
                {ctaLabel}
              </ButtonLink>
            </div>
          )}
        </div>

        <div
          aria-hidden="true"
          className={cn(
            "relative hidden h-full min-h-[11rem] items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br ring-1 ring-inset ring-slate-900/5 md:flex",
            tone.panel,
          )}
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-[1.5rem] bg-white shadow-lg shadow-slate-900/10">
            <span
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-2xl text-white",
                tone.iconBg,
              )}
            >
              <Icon className="h-7 w-7" />
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}

/**
 * Manual promotional carousel for the Home page. Slides come from the
 * promotions data (or the `slides` prop, e.g. from a future Firebase hook).
 * No autoplay: slides change only through the arrow and dot buttons, the
 * keyboard, or a native touch swipe (CSS scroll-snap).
 * @param {{ slides?: import("@/data/home/promotions.js").Promotion[] }} props
 */
function PromoCarousel({ slides = DEFAULT_SLIDES }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = slides.length;
  const current = Math.min(activeIndex, Math.max(total - 1, 0));

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const goTo = useCallback(
    (index) => {
      const track = trackRef.current;
      if (!track) return;

      const next = Math.min(Math.max(index, 0), total - 1);
      setActiveIndex(next);
      // behavior "auto" follows the CSS scroll-behavior of the track, which
      // is switched off for both reduced-motion signals below.
      track.scrollTo({ left: next * track.clientWidth, behavior: "auto" });
    },
    [total],
  );

  if (total === 0) return null;

  return (
    // Spacing, measured against the neighbouring sections:
    // - The Hero section ends with pb-16 sm:pb-24 (64px / 96px). The negative
    //   top margin pulls this section up into that padding, so the Hero card
    //   to carousel card gap is 56px on mobile and 48px from sm upwards.
    // - Healthcare Systems starts with py-20 sm:py-28 (80px / 112px). The
    //   negative bottom margin overlaps that padding, leaving 56px on mobile
    //   and 56px from sm upwards
    //   between the controls and its heading.
    // - `relative` keeps this section (and its controls) painted above the
    //   sections it overlaps. Padding is passed through className, not
    //   paddingY, so the shared Section's compact-mode py-10 cannot inflate it.
    <Section
      paddingY=""
      className="relative -mb-6 -mt-6 bg-white pb-0 pt-4 sm:-mb-14 sm:-mt-18 sm:pt-6"
    >
      <Container>
        <section
          aria-roledescription="carousel"
          aria-label="Medighar highlights"
          className="mx-auto flex max-w-5xl flex-col gap-2"
        >
          <h2 className="sr-only">Medighar highlights</h2>

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth pb-3 pt-1 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden [:root[data-reduced-motion=true]_&]:scroll-auto"
          >
            {slides.map((slide, index) => (
              <Slide
                key={slide.id}
                slide={slide}
                index={index}
                total={total}
                isActive={index === current}
              />
            ))}
          </div>

          <p role="status" className="sr-only">
            {`Slide ${current + 1} of ${total}: ${slides[current].title}`}
          </p>

          {total > 1 && (
            <div className="flex items-center justify-between gap-4 px-6 sm:px-8">
              <div className="flex items-center">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                    aria-current={index === current ? "true" : undefined}
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full",
                      FOCUS_RING,
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block h-2.5 rounded-full transition-all duration-200",
                        index === current
                          ? "w-6 bg-emerald-700"
                          : "w-2.5 bg-slate-300",
                      )}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  disabled={current === 0}
                  aria-label="Previous slide"
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white",
                    FOCUS_RING,
                  )}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(current + 1)}
                  disabled={current === total - 1}
                  aria-label="Next slide"
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white",
                    FOCUS_RING,
                  )}
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>
      </Container>
    </Section>
  );
}

export default PromoCarousel;
