import { useEffect, useState, type ReactNode } from "react";
import type Lenis from "lenis";
import { useReducedMotion } from "motion/react";
import { LenisContext } from "../../lib/lenis-context";

/**
 * Lenis smooth scrolling for wheel/trackpad, loaded after first paint so it stays
 * off the critical path. Off entirely when the user prefers reduced motion.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduce) return;
    let instance: Lenis | null = null;
    let cancelled = false;
    void import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      instance = new LenisClass({ autoRaf: true, lerp: 0.12 });
      setLenis(instance);
    });
    return () => {
      cancelled = true;
      instance?.destroy();
      setLenis(null);
    };
  }, [reduce]);

  return <LenisContext value={lenis}>{children}</LenisContext>;
}
