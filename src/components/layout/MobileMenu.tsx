import { Link, NavLink } from "react-router";
import { m, useReducedMotion } from "motion/react";
import { PiArrowUpRight, PiHeartStraight, PiMagnifyingGlass, PiShoppingBagOpen, PiX } from "react-icons/pi";
import { contact, primaryNav } from "../../data/nav";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";
import { selectCount, useCart } from "../../store/cart";
import { useUi } from "../../store/ui";
import { useWishlist } from "../../store/wishlist";
import Overlay from "../overlay/Overlay";
import IconButton from "../ui/IconButton";
import Logo from "../ui/Logo";

/** Full-screen mobile navigation sheet with staggered links. */
export default function MobileMenu() {
  const open = useUi((s) => s.panel === "menu");
  const close = useUi((s) => s.close);
  const openPanel = useUi((s) => s.open);
  const count = useCart(selectCount);
  const wishCount = useWishlist((s) => s.ids.length);
  const reduce = useReducedMotion();

  const item = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.08 + i * 0.06 } },
  });

  return (
    <Overlay open={open} onClose={close} label="Menu" variant="sheet">
      <div className="container-page grid h-[var(--header-h)] shrink-0 grid-cols-[1fr_auto_1fr] items-center">
        <IconButton label="Close menu" onClick={close} className="-ml-2.5">
          <PiX aria-hidden />
        </IconButton>
        <Link to="/" onClick={close} aria-label="ESPRO home" className="flex h-11 items-center text-ink">
          <Logo className="h-[1.375rem] w-auto" />
        </Link>
        <span />
      </div>

      <nav aria-label="Mobile" className="container-page flex flex-1 flex-col pb-10 pt-6">
        <ul className="flex flex-col">
          {primaryNav.map((link, i) => (
            <m.li key={link.to} {...item(i)} className="border-b border-line">
              <NavLink
                to={link.to}
                onClick={close}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-16 items-center justify-between py-3 font-display text-display-lg",
                    isActive ? "italic text-clay-deep" : "text-ink",
                  )
                }
              >
                {link.label}
                <PiArrowUpRight aria-hidden className="text-2xl text-muted-2" />
              </NavLink>
            </m.li>
          ))}
        </ul>

        <m.div {...item(primaryNav.length)} className="mt-8 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => openPanel("search")}
            className="label flex min-h-20 flex-col items-center justify-center gap-2 rounded-card bg-sand text-ink"
          >
            <PiMagnifyingGlass aria-hidden className="text-xl" />
            Search
          </button>
          <Link
            to="/wishlist"
            onClick={close}
            className="label flex min-h-20 flex-col items-center justify-center gap-2 rounded-card bg-sand text-ink"
          >
            <PiHeartStraight aria-hidden className="text-xl" />
            Wishlist ({wishCount})
          </Link>
          <button
            type="button"
            onClick={() => openPanel("cart")}
            className="label flex min-h-20 flex-col items-center justify-center gap-2 rounded-card bg-sand text-ink"
          >
            <PiShoppingBagOpen aria-hidden className="text-xl" />
            Cart ({count})
          </button>
        </m.div>

        <m.div {...item(primaryNav.length + 1)} className="mt-auto pt-10 text-sm text-muted">
          <p className="eyebrow mb-2 text-muted-2">We&rsquo;re here to help</p>
          <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center underline-offset-4 hover:underline">
            {contact.email}
          </a>
          <a href={contact.phoneHref} className="flex min-h-11 items-center underline-offset-4 hover:underline">
            {contact.phoneDisplay}
          </a>
        </m.div>
      </nav>
    </Overlay>
  );
}
