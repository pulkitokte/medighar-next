import Button from "@/shared/components/ui/Button.jsx";
import { cn } from "@/shared/lib/cn.js";
import { useComparison } from "@/hooks/useComparison.js";

/**
 * Toggle button for adding/removing a medicine from the comparison
 * selection. Stops click propagation so it can sit inside a navigable
 * MedicineCard without triggering navigation.
 *
 * The selected state shows "Remove" when the button is narrow and the full
 * "Remove from Compare" once it is wide enough (the wrapper is a container,
 * so the choice follows the button's own width, not the viewport). The
 * accessible name is always the full label.
 * @param {{ medicineId: string, className?: string }} props
 */
function CompareButton({ medicineId, className }) {
  const { isSelected, toggle, isFull } = useComparison();
  const selected = isSelected(medicineId);
  const disabled = !selected && isFull;

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggle(medicineId);
  };

  const fullLabel = selected
    ? "Remove from Compare"
    : disabled
      ? "Compare (Max 4)"
      : "Compare";

  return (
    <div className="@container w-full">
      <Button
        type="button"
        variant="outline"
        size="sm"
        fullWidth
        disabled={disabled}
        onClick={handleClick}
        aria-pressed={selected}
        aria-label={fullLabel}
        className={cn(
          "whitespace-nowrap rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600",
          selected
            ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
            : "border-slate-200 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50",
          className,
        )}
      >
        {selected ? (
          <>
            <span className="@[11rem]:hidden">Remove</span>
            <span className="hidden @[11rem]:inline">Remove from Compare</span>
          </>
        ) : (
          fullLabel
        )}
      </Button>
    </div>
  );
}

export default CompareButton;
