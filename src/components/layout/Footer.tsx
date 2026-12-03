import { Link } from "react-router";
import { PiArrowUp, PiInstagramLogo } from "react-icons/pi";
import { contact, footerColumns } from "../../data/nav";
import { scrollToY, useLenis } from "../../lib/lenis-context";
import Logo from "../ui/Logo";

export default function Footer() {
  const lenis = useLenis();
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-forest text-tan-light">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-12 pb-12 pt-16 md:grid-cols-3 lg:grid-cols-[1.5fr_repeat(3,1fr)] lg:gap-x-8 lg:pt-20">
        <div className="col-span-2 max-w-sm md:col-span-3 lg:col-span-1">
          <Link to="/" aria-label="Steepfell home" className="inline-flex h-11 items-center text-card">
            <Logo className="text-[2rem]" />
          </Link>
          <p className="mt-4 font-display text-display-sm text-card">
            Brew <em>anywhere.</em> Be anywhere.
          </p>
          <ul className="mt-6 text-sm">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={contact.instagramTag}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
              >
                <PiInstagramLogo aria-hidden className="text-lg" />
                #steepfell on Instagram
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-labelledby={`footer-${column.title}`}>
            <h2 id={`footer-${column.title}`} className="eyebrow font-sans text-tan">
              {column.title}
            </h2>
            <ul className="mt-4 text-sm">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-tan/25">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-tan sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} Steepfell Co. Demo store: no orders are placed and no payment is taken.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/help#terms" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Terms &amp; privacy
            </Link>
            <button
              type="button"
              onClick={() => scrollToY(lenis, 0, true)}
              className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:underline"
            >
              Back to top
              <PiArrowUp aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
