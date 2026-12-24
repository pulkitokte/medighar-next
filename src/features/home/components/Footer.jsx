import { NavLink } from "react-router-dom";
import Container from "@/shared/components/ui/Container.jsx";
import Logo from "@/shared/components/common/Logo.jsx";
import { description, copyright } from "@/config/branding.js";
import { QUICK_LINKS, RESOURCE_LINKS } from "@/data/home/footer.js";

// inline-block + vertical padding gives each link a taller tap target
// without changing how the list looks; the underline on hover adds a cue
// that does not rely on colour alone.
const LINK_CLASS =
  "inline-block rounded py-1 text-sm text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-emerald-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

const HEADING_CLASS =
  "text-xs font-semibold uppercase tracking-wide text-slate-600";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-gradient-to-b from-slate-50 to-white">
      <Container className="flex flex-col gap-14 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo size="sm" showText />
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              {description}
            </p>
          </div>

          <nav
            aria-labelledby="footer-quick-links-heading"
            className="flex flex-col gap-4"
          >
            <h3 id="footer-quick-links-heading" className={HEADING_CLASS}>
              Quick Links
            </h3>
            <ul className="flex flex-col gap-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={LINK_CLASS}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            aria-labelledby="footer-on-this-page-heading"
            className="flex flex-col gap-4"
          >
            <h3 id="footer-on-this-page-heading" className={HEADING_CLASS}>
              On This Page
            </h3>
            <ul className="flex flex-col gap-1">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={LINK_CLASS}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center gap-2 border-t border-slate-200 pt-8 text-center sm:items-start sm:text-left">
          <p className="text-xs text-slate-600">{copyright}</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;