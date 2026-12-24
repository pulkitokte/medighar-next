import { Link } from "react-router-dom";
import { cn } from "@/shared/lib/cn.js";

// Same visual tokens as the shared Button, so a link can look exactly like
// a button without nesting an interactive element inside another one.
const VARIANT_CLASSES = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-slate-200 text-slate-900 hover:bg-slate-300",
  outline: "border border-slate-300 text-slate-900 hover:bg-slate-100",
  ghost: "text-slate-900 hover:bg-slate-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2.5",
};

/**
 * A real link (not a button) styled like the shared Button. Pass `to` for a
 * route inside the app (React Router Link) or `href` for an in-page anchor
 * such as "#healthcare-systems".
 * @param {{
 *   to?: string,
 *   href?: string,
 *   variant?: keyof typeof VARIANT_CLASSES,
 *   size?: keyof typeof SIZE_CLASSES,
 *   className?: string,
 *   children: import("react").ReactNode,
 * }} props
 */
function ButtonLink({
  to,
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-lg font-medium transition-colors",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}

export default ButtonLink;
