import { X } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import { useFeatureDiscovery } from "@/hooks/useFeatureDiscovery.js";

/**
 * Looks for the hint. "emerald" is the original look (exactly the classes
 * the component always used) and the default, so existing pages are
 * unchanged. A page opts in to "lavender" with the `accent` prop. Every
 * class is a complete literal so Tailwind can generate it.
 */
const ACCENTS = {
  emerald: {
    container:
      "card-surface relative flex items-start gap-4 border border-dashed border-emerald-200 bg-emerald-50/40 p-5",
    iconTile: "bg-emerald-100",
    icon: "text-emerald-600",
    dismiss: "text-slate-400 hover:bg-slate-100 hover:text-slate-600",
  },
  lavender: {
    container:
      "relative flex items-start gap-3 rounded-2xl border border-violet-100 bg-violet-50/60 p-4 sm:gap-4 sm:p-5",
    iconTile: "bg-violet-100",
    icon: "text-violet-700",
    dismiss:
      "text-slate-500 hover:bg-violet-100 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
  },
};

/**
 * A small, dismissible, page-local hint introducing a single feature the
 * first time a user encounters it. Visually a lighter variant of
 * WelcomeCard's pattern (card-surface, dashed border, icon + text +
 * dismiss) — inline page content, never a positioned overlay, tooltip,
 * or popover, since no such primitive exists in this app and this batch
 * intentionally doesn't introduce one.
 *
 * Distinct from WelcomeCard: WelcomeCard is app-level and shown once,
 * anywhere. DiscoveryHint is per-feature — pass a unique hintKey and it
 * persists its own dismissal independently of any other hint or of the
 * welcome card.
 * @param {{
 *   hintKey: string,
 *   icon: import("react").ComponentType<{ className?: string }>,
 *   title: string,
 *   description: string,
 *   accent?: "emerald" | "lavender",
 * }} props
 */
function DiscoveryHint({
  hintKey,
  icon: Icon,
  title,
  description,
  accent = "emerald",
}) {
  const { isHintSeen, dismissHint } = useFeatureDiscovery();
  const accentClasses = ACCENTS[accent] ?? ACCENTS.emerald;

  if (isHintSeen(hintKey)) return null;

  return (
    <div className={accentClasses.container}>
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
          accentClasses.iconTile,
        )}
      >
        <Icon
          className={cn("h-5 w-5", accentClasses.icon)}
          aria-hidden="true"
        />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1 pr-8">
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
      </div>

      <button
        type="button"
        onClick={() => dismissHint(hintKey)}
        aria-label="Dismiss hint"
        className={cn(
          "absolute right-3 top-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
          accentClasses.dismiss,
        )}
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export default DiscoveryHint;
