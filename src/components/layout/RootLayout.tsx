import { useEffect, useState } from "react";
import { useLocation, useMatches, useOutlet } from "react-router";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { useRouteScroll } from "../../lib/hooks/useRouteScroll";
import { EASE } from "../../lib/motion";
import { useUi } from "../../store/ui";
import type { RouteHandle } from "../../types";
import CartDrawer from "../overlay/CartDrawer";
import SearchOverlay from "../overlay/SearchOverlay";
import FlyToCart from "../product/FlyToCart";
import AnnouncementBar from "./AnnouncementBar";
import Footer from "./Footer";
import Header from "./Header";
import NavigationProgress from "./NavigationProgress";
import Toasts from "./Toasts";

export default function RootLayout() {
  const location = useLocation();
  const matches = useMatches();
  const closePanel = useUi((s) => s.close);
  const onExitComplete = useRouteScroll();

  const transparentHeader = matches.some((match) => (match.handle as RouteHandle | undefined)?.transparentHeader);

  // Any open panel closes when the page changes.
  useEffect(() => {
    closePanel();
  }, [location.pathname, closePanel]);

  return (
    <>
      <a
        href="#main"
        className="label fixed left-4 top-4 z-[90] -translate-y-24 rounded-full bg-ink px-5 py-3 text-card transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header transparent={transparentHeader} />
      <NavigationProgress />
      <main id="main" tabIndex={-1} className={cn("outline-none", transparentHeader && "-mt-[var(--header-h)]")}>
        <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
          <PageTransition key={location.pathname} />
        </AnimatePresence>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <FlyToCart />
      <Toasts />
    </>
  );
}

/** Keeps rendering the outlet it mounted with, so the old page can fade out intact. */
function PageTransition() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  const reduce = useReducedMotion();

  return (
    <m.div
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeIn" } }}
    >
      {frozen}
    </m.div>
  );
}
