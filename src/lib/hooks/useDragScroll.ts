import { useEffect, type RefObject } from "react";

const DRAG_THRESHOLD = 6;

/**
 * Click-and-drag horizontal scrolling for mouse users. Touch keeps native swipe.
 * Scroll-snap is paused while dragging, then the rail glides to the nearest item.
 * A click that ends a drag is swallowed so links inside don't fire.
 */
export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let pointerId = -1;
    let startX = 0;
    let startLeft = 0;
    let dragging = false;
    let moved = false;
    let restoreTimer = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      moved = false;
      pointerId = event.pointerId;
      startX = event.clientX;
      startLeft = el.scrollLeft;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      if (!moved && Math.abs(dx) > DRAG_THRESHOLD) {
        moved = true;
        window.clearTimeout(restoreTimer);
        el.setPointerCapture(pointerId);
        el.style.scrollSnapType = "none";
        el.style.scrollBehavior = "auto";
        el.dataset.dragging = "true";
      }
      if (moved) el.scrollLeft = startLeft - dx;
    };

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) return;
      if (el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId);
      delete el.dataset.dragging;

      // Glide to the nearest item, then hand control back to CSS snapping.
      const padding = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const items = Array.from(el.children) as HTMLElement[];
      const target = items.reduce(
        (best, item) => {
          const left = item.offsetLeft - padding;
          return Math.abs(left - el.scrollLeft) < Math.abs(best - el.scrollLeft) ? left : best;
        },
        el.scrollLeft,
      );
      el.style.scrollBehavior = "";
      el.scrollTo({ left: target, behavior: "smooth" });
      restoreTimer = window.setTimeout(() => {
        el.style.scrollSnapType = "";
      }, 450);
    };

    const onClickCapture = (event: MouseEvent) => {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
      }
    };

    const onDragStart = (event: DragEvent) => event.preventDefault();

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("click", onClickCapture, true);
    el.addEventListener("dragstart", onDragStart);
    return () => {
      window.clearTimeout(restoreTimer);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("click", onClickCapture, true);
      el.removeEventListener("dragstart", onDragStart);
    };
  }, [ref]);
}
