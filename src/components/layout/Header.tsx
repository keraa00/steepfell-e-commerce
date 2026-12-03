import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { m, useMotionValueEvent, useScroll } from "motion/react";
import { PiHeartStraight, PiList, PiMagnifyingGlass, PiShoppingBagOpen } from "react-icons/pi";
import { primaryNav } from "../../data/nav";
import { cn } from "../../lib/cn";
import { EASE, SPRING } from "../../lib/motion";
import { selectCount, useCart } from "../../store/cart";
import { useUi } from "../../store/ui";
import { useWishlist } from "../../store/wishlist";
import IconButton from "../ui/IconButton";
import Logo from "../ui/Logo";
import MobileMenu from "./MobileMenu";

const HIDE_AFTER = 160;

function useIsMac() {
  const [isMac, setIsMac] = useState(false);
  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);
  return isMac;
}

/**
 * Sticky header. Transparent over the hero on routes that ask for it, solid cream
 * once scrolled. Hides on scroll down and comes back on scroll up.
 */
export default function Header({ transparent }: { transparent: boolean }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const panel = useUi((s) => s.panel);
  const open = useUi((s) => s.open);
  const cartPulse = useUi((s) => s.cartPulse);
  const count = useCart(selectCount);
  const wishCount = useWishlist((s) => s.ids.length);
  const isMac = useIsMac();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (panel) return;
    if (y > prev + 2 && y > HIDE_AFTER) setHidden(true);
    else if (y < prev - 2 || y <= HIDE_AFTER) setHidden(false);
  });

  // Reveal the header when something is added so the cart badge bounce is visible.
  useEffect(() => {
    if (cartPulse > 0) setHidden(false);
  }, [cartPulse]);

  const solid = !transparent || scrolled;

  return (
    <>
      <m.header
        className={cn(
          "sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-soft",
          solid ? "border-b border-line/70 bg-cream/92 shadow-[0_1px_0_rgb(31_42_34/0.02)] backdrop-blur-md" : "border-b border-transparent bg-transparent",
        )}
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease: EASE }}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="container-page grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left: mobile menu + search / desktop nav */}
          <div className="flex items-center">
            <div className="-ml-2.5 flex items-center lg:hidden">
              <IconButton label="Open menu" aria-haspopup="dialog" onClick={() => open("menu")}>
                <PiList aria-hidden />
              </IconButton>
              <IconButton label="Search" aria-haspopup="dialog" onClick={() => open("search")}>
                <PiMagnifyingGlass aria-hidden />
              </IconButton>
            </div>
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {primaryNav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          "label group relative inline-flex h-11 items-center px-3 text-ink",
                          isActive && "text-clay-deep",
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          <span
                            aria-hidden
                            className={cn(
                              "absolute inset-x-3 bottom-2 h-px origin-left bg-current transition-transform duration-400 ease-soft",
                              isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                            )}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Center: wordmark */}
          <Link to="/" aria-label="Steepfell home" className="flex h-11 items-center px-1 text-ink">
            <Logo className="text-[1.5rem] lg:text-[1.75rem]" />
          </Link>

          {/* Right: search, wishlist, cart */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => open("search")}
              aria-haspopup="dialog"
              className="label hidden h-11 items-center gap-2 rounded-full px-3 text-ink transition-colors hover:bg-ink/5 lg:inline-flex"
            >
              <PiMagnifyingGlass aria-hidden className="text-lg" />
              Search
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-sans text-[0.625rem] tracking-normal text-muted-2">
                {isMac ? "⌘K" : "Ctrl K"}
              </kbd>
            </button>
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishCount} ${wishCount === 1 ? "item" : "items"}`}
              className="relative hidden size-11 items-center justify-center rounded-full text-[1.375rem] transition-colors hover:bg-ink/5 lg:inline-flex"
            >
              <PiHeartStraight aria-hidden />
              {wishCount > 0 && (
                <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-clay px-1 text-[0.625rem] font-medium leading-4 text-card">
                  {wishCount}
                </span>
              )}
            </Link>

            {/* Desktop cart pill */}
            <button
              type="button"
              id="cart-button"
              onClick={() => open("cart")}
              aria-haspopup="dialog"
              aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
              className="label ml-2 hidden h-11 items-center gap-2 rounded-full bg-ink px-5 text-card transition-colors duration-300 hover:bg-forest lg:inline-flex"
            >
              Cart
              <m.span
                key={cartPulse}
                aria-hidden
                initial={{ scale: cartPulse ? 1.5 : 1 }}
                animate={{ scale: 1 }}
                transition={SPRING}
                className="inline-grid min-w-5 place-items-center rounded-full bg-clay px-1.5 text-[0.6875rem] leading-5 tracking-normal"
              >
                {count}
              </m.span>
            </button>

            {/* Mobile cart icon */}
            <button
              type="button"
              id="cart-button-mobile"
              onClick={() => open("cart")}
              aria-haspopup="dialog"
              aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
              className="relative -mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-[1.375rem] transition-colors hover:bg-ink/5 lg:hidden"
            >
              <PiShoppingBagOpen aria-hidden />
              {count > 0 && (
                <m.span
                  key={cartPulse}
                  aria-hidden
                  initial={{ scale: cartPulse ? 1.6 : 1 }}
                  animate={{ scale: 1 }}
                  transition={SPRING}
                  className="absolute right-0.5 top-0.5 grid min-w-[1.125rem] place-items-center rounded-full bg-clay px-1 text-[0.625rem] font-medium leading-[1.125rem] text-card"
                >
                  {count}
                </m.span>
              )}
            </button>
          </div>
        </div>
      </m.header>
      <MobileMenu />
    </>
  );
}
