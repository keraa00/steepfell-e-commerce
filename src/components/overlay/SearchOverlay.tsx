import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { PiMagnifyingGlass, PiX } from "react-icons/pi";
import { primaryNav } from "../../data/nav";
import { useUi } from "../../store/ui";
import IconButton from "../ui/IconButton";
import Overlay from "./Overlay";

/**
 * Search dialog (Cmd/Ctrl+K). Phase 1 shell with quick links; fuzzy search over
 * products and guides with keyboard navigation lands in phase 5.
 */
export default function SearchOverlay() {
  const open = useUi((s) => s.panel === "search");
  const openPanel = useUi((s) => s.open);
  const close = useUi((s) => s.close);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPanel("search");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openPanel]);

  return (
    <Overlay open={open} onClose={close} label="Search" variant="modal" initialFocusRef={inputRef}>
      <div className="flex items-center gap-3 border-b-2 border-line px-5 transition-colors focus-within:border-clay-deep">
        <PiMagnifyingGlass aria-hidden className="shrink-0 text-xl text-muted-2" />
        <label htmlFor="site-search" className="sr-only">
          Search products and guides
        </label>
        <input
          ref={inputRef}
          id="site-search"
          type="search"
          placeholder="Search presses, guides…"
          autoComplete="off"
          className="h-16 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-2"
        />
        <IconButton label="Close search" onClick={close} className="-mr-2.5">
          <PiX aria-hidden />
        </IconButton>
      </div>
      <div className="p-5">
        <p className="eyebrow text-muted-2">Jump to</p>
        <ul className="mt-2 grid grid-cols-2 gap-1">
          {primaryNav.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={close}
                className="flex min-h-11 items-center rounded-xl px-3 transition-colors hover:bg-sand"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Overlay>
  );
}
