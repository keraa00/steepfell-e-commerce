import { useEffect, useRef, type RefObject } from "react";
import { useLenis } from "../lenis-context";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

/** How many modals are open; the page behind is inert and locked while > 0. */
let openCount = 0;

function setBackgroundLocked(locked: boolean) {
  const root = document.getElementById("root");
  if (root) root.inert = locked;
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.getClientRects().length > 0 && !el.closest("[inert]"),
  );
}

interface ModalOptions {
  onClose: () => void;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Everything a modal surface needs while mounted: background inert + scroll lock
 * (including Lenis), a focus trap, Esc to close, and focus restored on unmount.
 */
export function useModal(containerRef: RefObject<HTMLElement | null>, { onClose, initialFocusRef }: ModalOptions) {
  const lenis = useLenis();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    openCount += 1;
    if (openCount === 1) setBackgroundLocked(true);
    lenis?.stop();

    const frame = requestAnimationFrame(() => {
      const target = initialFocusRef?.current ?? getFocusable(container)[0] ?? container;
      target.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable(container);
      if (items.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      openCount -= 1;
      if (openCount === 0) {
        setBackgroundLocked(false);
        lenis?.start();
      }
      // Restore focus after the background is interactive again.
      if (previouslyFocused?.isConnected) previouslyFocused.focus({ preventScroll: true });
    };
  }, [containerRef, initialFocusRef, lenis]);
}
