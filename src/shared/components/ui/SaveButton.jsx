import { Bookmark } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import { useBookmarks } from "@/hooks/useBookmarks.js";

/**
 * Colours for the unsaved and saved states. "blue" is the original look and
 * the default, so every existing page renders exactly as before; a page
 * opts in to "emerald" with the `accent` prop. Every class is a complete
 * literal so Tailwind can generate it.
 */
const ACCENT_CLASSES = {
  blue: {
    saved: "border-blue-200 bg-blue-50 text-blue-600",
    unsaved: "border-slate-200 bg-white text-slate-400 hover:text-slate-600",
    fill: "fill-blue-600",
    focus: "",
  },
  emerald: {
    saved: "border-emerald-200 bg-emerald-50 text-emerald-700",
    unsaved:
      "border-emerald-100 bg-white text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50",
    fill: "fill-emerald-600",
    focus:
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600",
  },
  amber: {
    saved: "border-amber-200 bg-amber-50 text-amber-700",
    unsaved:
      "border-amber-100 bg-white text-amber-600 hover:border-amber-200 hover:bg-amber-50",
    fill: "fill-amber-600",
    focus:
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600",
  },
  lavender: {
    saved: "border-violet-200 bg-violet-50 text-violet-700",
    unsaved:
      "border-violet-100 bg-white text-violet-500 hover:border-violet-200 hover:bg-violet-50",
    fill: "fill-violet-500",
    focus:
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
  },
};

/**
 * Reusable, entity-agnostic save/bookmark toggle. Works for any module by
 * passing its bookmark type ("doctor", "medicine", "disease", "pharmacy")
 * and the entity's id. Stops click propagation so it can be placed inside
 * clickable/navigable cards without triggering navigation.
 * The accessible name is constant; the saved state is conveyed by
 * aria-pressed so screen readers do not hear a contradictory name/state.
 * `accent` ("blue" by default, or "emerald" / "amber" / "lavender") only changes colours.
 * @param {{ type: "doctor"|"medicine"|"disease"|"pharmacy", id: string, className?: string, accent?: "blue"|"emerald"|"amber"|"lavender" }} props
 */
function SaveButton({ type, id, className, accent = "blue" }) {
  const { isBookmarked, toggle } = useBookmarks(type);
  const saved = isBookmarked(id);
  const accentClasses = ACCENT_CLASSES[accent] ?? ACCENT_CLASSES.blue;

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggle(id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label="Save for later"
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border shadow-sm transition-colors",
        saved ? accentClasses.saved : accentClasses.unsaved,
        accentClasses.focus,
        className,
      )}
    >
      <Bookmark
        className={cn("h-4 w-4", saved && accentClasses.fill)}
        aria-hidden="true"
      />
    </button>
  );
}

export default SaveButton;
