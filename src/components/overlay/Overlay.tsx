import { useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion, type TargetAndTransition } from "motion/react";
import { cn } from "../../lib/cn";
import { useModal } from "../../lib/hooks/useModal";
import { EASE } from "../../lib/motion";

type Variant = "drawer" | "sheet" | "modal" | "bottom" | "lightbox";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name for the dialog. */
  label: string;
  variant: Variant;
  children: ReactNode;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
}

const panelClass: Record<Variant, string> = {
  drawer:
    "absolute inset-y-0 right-0 flex w-full max-w-[28rem] flex-col bg-cream shadow-[var(--shadow-drawer)] sm:rounded-l-card",
  sheet: "absolute inset-0 flex flex-col overflow-y-auto bg-cream",
  modal:
    "absolute inset-x-4 top-[8vh] mx-auto flex max-h-[80dvh] max-w-2xl flex-col overflow-hidden rounded-card bg-card shadow-[var(--shadow-lift)]",
  bottom: "absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-card bg-cream shadow-[var(--shadow-lift)]",
  lightbox: "absolute inset-0 flex items-center justify-center p-4 md:p-10",
};

function panelMotion(variant: Variant, reduce: boolean) {
  const t = { duration: 0.45, ease: EASE };
  if (reduce) {
    return { initial: { opacity: 0 }, animate: { opacity: 1, transition: t }, exit: { opacity: 0, transition: { duration: 0.2 } } };
  }
  const from: Record<Variant, TargetAndTransition> = {
    drawer: { x: "100%" },
    sheet: { opacity: 0, y: -16 },
    modal: { opacity: 0, y: 12, scale: 0.98 },
    bottom: { y: "100%" },
    lightbox: { opacity: 0, scale: 0.97 },
  };
  return {
    initial: from[variant],
    animate: { x: 0, y: 0, opacity: 1, scale: 1, transition: t },
    exit: { ...from[variant], transition: { duration: 0.3, ease: EASE } },
  };
}

/**
 * Shared modal surface: portal, backdrop, focus trap, Esc, scroll lock and inert
 * background. Used by the cart drawer, mobile menu, search, filters and lightbox.
 */
export default function Overlay(props: OverlayProps) {
  // Nothing to portal into during the build-time prerender.
  if (typeof document === "undefined") return null;
  return createPortal(<AnimatePresence>{props.open && <OverlayPanel {...props} />}</AnimatePresence>, document.body);
}

function OverlayPanel({ onClose, label, variant, children, initialFocusRef, className }: OverlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  useModal(ref, { onClose, initialFocusRef });

  const dark = variant === "lightbox";

  return (
    <div className="fixed inset-0 z-[70]">
      <m.div
        aria-hidden="true"
        className={cn("absolute inset-0", dark ? "bg-ink/90" : "bg-ink/40 backdrop-blur-[2px]")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.3 } }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
        onClick={onClose}
      />
      <m.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        data-lenis-prevent
        className={cn(panelClass[variant], "outline-none", dark && "on-dark pointer-events-none", className)}
        {...panelMotion(variant, reduce)}
      >
        {children}
      </m.div>
    </div>
  );
}
