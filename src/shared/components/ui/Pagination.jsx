import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/cn.js";

/**
 * Accent colours for the focus ring, the current page and the hover state.
 * "blue" is the original look and the default, so every existing page
 * renders exactly as before; a page opts in to "emerald", "amber" or "lavender" with the `accent`
 * prop. Every class is a complete literal so Tailwind can generate it.
 */
const ACCENT_CLASSES = {
  blue: {
    focus: "focus-visible:outline-blue-500",
    current: "bg-blue-600 text-white shadow-sm",
    hover: "hover:border-slate-300 hover:bg-slate-50",
  },
  emerald: {
    focus: "focus-visible:outline-emerald-600",
    current: "bg-emerald-700 text-white shadow-sm",
    hover:
      "hover:border-emerald-200 hover:bg-emerald-50 disabled:hover:border-slate-200",
  },
  amber: {
    focus: "focus-visible:outline-amber-600",
    current: "bg-amber-700 text-white shadow-sm shadow-amber-900/10",
    hover:
      "hover:border-amber-200 hover:bg-amber-50 disabled:hover:border-slate-200",
  },
  // Soft lavender: a pale fill with dark violet text for the current page
  // (calm, and readable without relying on white text).
  lavender: {
    focus: "focus-visible:outline-violet-500",
    current: "border border-violet-300 bg-violet-100 text-violet-900 shadow-sm",
    hover:
      "hover:border-violet-200 hover:bg-violet-50 disabled:hover:border-slate-200",
  },
};

/**
 * @param {{
 *   currentPage: number,
 *   totalPages: number,
 *   onPageChange: (page: number) => void,
 *   accent?: "blue" | "emerald" | "amber" | "lavender",
 * }} props
 */
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  accent = "blue",
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const accentClasses = ACCENT_CLASSES[accent] ?? ACCENT_CLASSES.blue;

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        aria-label="Previous page"
        onClick={() => onPageChange(currentPage - 1)}
        className={cn(
          "transition-premium flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent",
          accentClasses.hover,
          accentClasses.focus,
        )}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          aria-current={page === currentPage ? "page" : undefined}
          onClick={() => onPageChange(page)}
          className={cn(
            "transition-premium flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
            accentClasses.focus,
            page === currentPage
              ? accentClasses.current
              : cn(
                  "border border-slate-200 text-slate-600",
                  accentClasses.hover,
                ),
          )}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        aria-label="Next page"
        onClick={() => onPageChange(currentPage + 1)}
        className={cn(
          "transition-premium flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent",
          accentClasses.hover,
          accentClasses.focus,
        )}
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}

export default Pagination;
