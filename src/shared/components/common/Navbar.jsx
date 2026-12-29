import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  matchPath,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Home,
  Stethoscope,
  Pill,
  Activity,
  Store,
  LayoutDashboard,
  Bookmark,
  History,
  GitCompare,
  CalendarClock,
  Bell,
  BellRing,
  FileText,
  Calendar,
  BarChart3,
  IdCard,
  Users,
  Clock3,
  FileBarChart,
  Settings,
  BookUser,
  Menu,
  X,
  ChevronDown,
  Search,
} from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import Logo from "@/shared/components/common/Logo.jsx";
import Button from "@/shared/components/ui/Button.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import { useFeatureDiscovery } from "@/hooks/useFeatureDiscovery.js";
import { useAuth } from "@/hooks/useAuth.js";
import { requestGlobalSearchOpen } from "@/hooks/useGlobalSearch.js";

const PRIMARY_LINKS = [
  { label: "Home", to: "/home", icon: Home },
  { label: "Doctors", to: "/doctors", icon: Stethoscope },
  { label: "Medicines", to: "/medicines", icon: Pill },
  { label: "Diseases", to: "/diseases", icon: Activity },
  { label: "Pharmacy", to: "/pharmacy", icon: Store },
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
];

const SECONDARY_GROUPS = [
  {
    label: "Personal",
    links: [
      { label: "Saved", to: "/saved", icon: Bookmark },
      { label: "Recently Viewed", to: "/recent", icon: History },
      { label: "Compare Medicines", to: "/compare", icon: GitCompare },
    ],
  },
  {
    label: "Care",
    links: [
      { label: "Appointments", to: "/appointments", icon: CalendarClock },
      { label: "Reminders", to: "/reminders", icon: Bell },
      { label: "Medical Records", to: "/medical-records", icon: FileText },
      { label: "Medical ID", to: "/medical-profile", icon: IdCard },
      { label: "Family", to: "/family", icon: Users },
      { label: "Health Passport", to: "/passport", icon: BookUser },
    ],
  },
  {
    label: "Planning",
    links: [
      { label: "Health Calendar", to: "/calendar", icon: Calendar },
      { label: "Health Insights", to: "/insights", icon: BarChart3 },
      { label: "Health Timeline", to: "/timeline", icon: Clock3 },
      { label: "Health Reports", to: "/reports", icon: FileBarChart },
    ],
  },
  {
    label: "Account",
    links: [
      { label: "Notifications", to: "/notifications", icon: BellRing },
      { label: "Settings", to: "/settings", icon: Settings },
    ],
  },
];

// Desktop More panel: two stacked columns. The groups are different heights
// (3, 6, 4 and 2 links), so laying them out as grid rows left a large empty
// area under the short groups. Columns pair a short group with a longer one
// so both columns end at about the same height. The group data itself (and
// the mobile menu, which uses SECONDARY_GROUPS directly) is unchanged.
const MORE_COLUMN_LABELS = [
  ["Personal", "Planning"],
  ["Care", "Account"],
];

const MORE_COLUMNS = MORE_COLUMN_LABELS.map((labels) =>
  labels
    .map((label) => SECONDARY_GROUPS.find((group) => group.label === label))
    .filter(Boolean),
);

// Every destination listed in the More menu, flattened once.
const MORE_LINKS = SECONDARY_GROUPS.flatMap((group) => group.links);

/**
 * True when the current pathname belongs to a More-menu destination. It uses
 * the same matching rules as NavLink (whole path segments, nested routes
 * included, so /appointments/book/doctor-1 counts as /appointments and
 * /saved-extra does not count as /saved).
 * @param {string} pathname
 */
function isMoreRouteActive(pathname) {
  return MORE_LINKS.some(
    (link) => matchPath({ path: link.to, end: false }, pathname) !== null,
  );
}

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// The desktop navigation shows from lg (1024px) upwards; below that the
// header shows only the logo, search, account button and the menu button.
const DESKTOP_QUERY = "(min-width: 1024px)";

function PrimaryNavLink({ link }) {
  const Icon = link.icon;

  return (
    <NavLink
      to={link.to}
      className={({ isActive }) =>
        cn(
          "relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors duration-200",
          "hover:bg-slate-100 hover:text-slate-900",
          FOCUS_RING,
          isActive && "bg-emerald-50 text-emerald-800",
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {link.label}
    </NavLink>
  );
}

function NewBadge() {
  return (
    <span className="ml-auto shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-800">
      New
    </span>
  );
}

function MoreMenuLink({ link, onNavigate }) {
  const Icon = link.icon;
  const { isNew } = useFeatureDiscovery();

  return (
    <NavLink
      to={link.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors duration-200",
          "hover:bg-slate-50 hover:text-slate-900",
          FOCUS_RING,
          isActive && "bg-emerald-50 text-emerald-800",
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {link.label}
      {isNew(link.to) && <NewBadge />}
    </NavLink>
  );
}

function MoreMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const hasActiveRoute = isMoreRouteActive(pathname);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = "navbar-more-menu";

  useEffect(() => {
    if (!isOpen) return undefined;

    function handlePointerDown(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        // Return focus to the control that opened the menu.
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Close when keyboard focus leaves the whole menu (button + panel). The
  // panel has tabIndex={-1}, so clicking its padding keeps focus inside.
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      onBlur={handleBlur}
      className="relative hidden lg:block"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors duration-200",
          "hover:bg-slate-100 hover:text-slate-900",
          FOCUS_RING,
          hasActiveRoute && "bg-emerald-50 text-emerald-800",
          isOpen &&
            (hasActiveRoute ? "bg-emerald-100" : "bg-slate-100 text-slate-900"),
        )}
      >
        More
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={menuId}
          tabIndex={-1}
          className={cn(
            "absolute right-0 top-full z-50 mt-2 w-[560px] max-w-[90vw] rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-900/10 outline-none",
            // Quick fade and 4px rise on open. "starting:" is the style the
            // element enters from; the transition is switched off for both
            // the operating-system and the in-app reduced-motion settings.
            "transition duration-150 ease-out starting:translate-y-1 starting:opacity-0",
            "motion-reduce:transition-none [:root[data-reduced-motion=true]_&]:transition-none",
          )}
        >
          <div className="grid grid-cols-2 items-start gap-x-6">
            {MORE_COLUMNS.map((groups) => (
              <div key={groups[0].label} className="flex flex-col gap-5">
                {groups.map((group) => (
                  <div key={group.label} className="flex flex-col gap-1">
                    <span className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {group.label}
                    </span>
                    {group.links.map((link) => (
                      <MoreMenuLink
                        key={link.to}
                        link={link}
                        onNavigate={() => setIsOpen(false)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNavLink({ link, onNavigate }) {
  const Icon = link.icon;
  const { isNew } = useFeatureDiscovery();

  return (
    <NavLink
      to={link.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition-colors duration-200",
          "hover:bg-slate-100",
          FOCUS_RING,
          isActive && "bg-emerald-50 text-emerald-800",
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {link.label}
      {isNew(link.to) && <NewBadge />}
    </NavLink>
  );
}

/**
 * Visible search control. It only asks the existing, globally mounted
 * Command Palette to open (the same request SearchHint and the Home hero
 * use); it does not implement any search itself.
 */
function SearchButton() {
  return (
    <button
      type="button"
      onClick={() => requestGlobalSearchOpen()}
      aria-label="Search Medighar"
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white text-sm font-medium text-slate-600 transition-colors duration-200 xl:w-auto xl:px-4",
        "hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800",
        FOCUS_RING,
      )}
    >
      <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden xl:inline">Search</span>
    </button>
  );
}

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const accountLabel = user ? "Account" : "Sign in";

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);

  // Mobile menu: move focus into the dialog, keep Tab inside it, close on
  // Escape or when the viewport grows to the desktop layout, lock body
  // scroll, and give focus back to the menu button when it closes.
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const panel = panelRef.current;
    const trigger = menuButtonRef.current;
    const desktopQuery = window.matchMedia(DESKTOP_QUERY);

    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(panel.querySelectorAll(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!panel.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function handleDesktopChange(event) {
      if (event.matches) setIsMobileMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleDesktopChange);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleDesktopChange);
      document.body.style.overflow = "";

      if (trigger && document.contains(trigger)) trigger.focus();
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Fully opaque on purpose: any transparency lets coloured page content
          (for example the emerald sort pill) show through as a blurred patch
          while scrolling. */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <Container className="flex h-16 items-center gap-4">
          <Link
            to="/home"
            className={cn("flex shrink-0 items-center rounded-lg", FOCUS_RING)}
          >
            <Logo size="sm" showText markClassName="bg-emerald-700" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden min-w-0 flex-1 items-center gap-1 lg:flex"
          >
            {PRIMARY_LINKS.map((link) => (
              <PrimaryNavLink key={link.to} link={link} />
            ))}
            <MoreMenu />
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <SearchButton />

            <Button
              size="sm"
              onClick={() => navigate("/login")}
              className={cn(
                "hidden bg-emerald-700 hover:bg-emerald-800 sm:inline-flex",
                FOCUS_RING,
              )}
            >
              {accountLabel}
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-panel"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors duration-200 hover:bg-slate-100 lg:hidden",
                FOCUS_RING,
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* The overlay is a sibling of the header, not a child, so "fixed inset-0"
          always fills the viewport. (When the header used backdrop-blur, that
          made the header the containing block for fixed descendants and the
          overlay was sized to the 64px bar; keep it a sibling so a future
          blur or transform on the header cannot bring that back.) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[150] lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={panelRef}
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col overflow-y-auto border-l border-slate-200 bg-white pr-[env(safe-area-inset-right)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
              <Logo size="sm" showText markClassName="bg-emerald-700" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors duration-200 hover:bg-slate-100",
                  FOCUS_RING,
                )}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-6 p-3"
            >
              <div className="flex flex-col gap-1">
                {PRIMARY_LINKS.map((link) => (
                  <MobileNavLink
                    key={link.to}
                    link={link}
                    onNavigate={() => setIsMobileMenuOpen(false)}
                  />
                ))}
              </div>

              {SECONDARY_GROUPS.map((group) => (
                <div key={group.label} className="flex flex-col gap-1">
                  <span className="px-4 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {group.label}
                  </span>
                  {group.links.map((link) => (
                    <MobileNavLink
                      key={link.to}
                      link={link}
                      onNavigate={() => setIsMobileMenuOpen(false)}
                    />
                  ))}
                </div>
              ))}
            </nav>

            <div className="mt-auto px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Button
                fullWidth
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate("/login");
                }}
                className={cn(
                  "bg-emerald-700 hover:bg-emerald-800",
                  FOCUS_RING,
                )}
              >
                {accountLabel}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
