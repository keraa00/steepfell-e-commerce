import { createContext, use } from "react";
import type Lenis from "lenis";

/** Null when smooth scrolling is off (reduced motion) or not yet started. */
export const LenisContext = createContext<Lenis | null>(null);

export function useLenis(): Lenis | null {
  return use(LenisContext);
}

/** Scrolls with Lenis when it's running, natively otherwise. */
export function scrollToY(lenis: Lenis | null, top: number, smooth = false): void {
  if (lenis) {
    lenis.scrollTo(top, { immediate: !smooth, force: true });
  } else {
    window.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
  }
}
