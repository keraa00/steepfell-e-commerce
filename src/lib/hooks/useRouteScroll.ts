import { useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { scrollToY, useLenis } from "../lenis-context";

function scrollToHash(hash: string): boolean {
  const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (!el) return false;
  el.scrollIntoView({ block: "start" });
  return true;
}

/**
 * Scroll restoration that cooperates with page transitions: the new page is
 * scrolled (top, saved position on back/forward, or #hash) only once the old
 * page has finished fading out. Returns the AnimatePresence onExitComplete handler.
 */
export function useRouteScroll() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const lenis = useLenis();
  const positions = useRef(new Map<string, number>());
  const latest = useRef({ key: location.key, hash: location.hash, navigationType });
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    latest.current = { key: location.key, hash: location.hash, navigationType };
  }, [location.key, location.hash, navigationType]);

  // Remember where each history entry was scrolled to.
  useEffect(() => {
    const key = location.key;
    const save = () => positions.current.set(key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [location.key]);

  // Hash changes on the same page (and a hash on first load) scroll directly.
  useEffect(() => {
    const samePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;
    if (samePage && location.hash) {
      requestAnimationFrame(() => scrollToHash(location.hash));
    }
  }, [location.key, location.pathname, location.hash]);

  return useCallback(() => {
    const { key, hash, navigationType: type } = latest.current;
    if (hash) {
      requestAnimationFrame(() => {
        if (!scrollToHash(hash)) scrollToY(lenis, 0);
      });
    } else {
      const saved = type === "POP" ? positions.current.get(key) : undefined;
      scrollToY(lenis, saved ?? 0);
    }
    // Move focus to the new page for screen reader and keyboard users.
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [lenis]);
}
