import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { PiArrowLeft, PiArrowRight } from "react-icons/pi";
import { cn } from "../../lib/cn";
import { useDragScroll } from "../../lib/hooks/useDragScroll";
import IconButton from "./IconButton";

interface RailProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Horizontal product rail: scroll-snap, mouse drag, native swipe, prev/next
 * buttons and a progress thumb. Children should be <li> items (the <ul> is the offset parent for snapping).
 */
export default function Rail({ label, children, className }: RailProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const reduce = useReducedMotion();
  useDragScroll(listRef);

  const update = useCallback(() => {
    const el = listRef.current;
    const thumb = thumbRef.current;
    if (!el || !thumb) return;
    const max = el.scrollWidth - el.clientWidth;
    const visible = el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1;
    thumb.style.width = `${Math.min(1, visible) * 100}%`;
    thumb.style.transform = `translateX(${(el.scrollLeft / el.clientWidth) * 100}%)`;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }, []);

  const onScroll = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [update]);

  const page = (direction: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={className}>
      <ul
        ref={listRef}
        aria-label={label}
        onScroll={onScroll}
        className={cn(
          "scrollbar-none relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-10 pt-3 scroll-px-4",
          "md:-mx-8 md:px-8 md:scroll-px-8 lg:gap-6 xl:-mx-12 xl:px-12 xl:scroll-px-12",
          "cursor-grab data-[dragging=true]:cursor-grabbing data-[dragging=true]:select-none",
        )}
      >
        {children}
      </ul>
      <div className="-mt-4 flex items-center gap-4">
        <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-track" aria-hidden>
          <div ref={thumbRef} className="absolute inset-y-0 left-0 rounded-full bg-ink transition-transform duration-150 ease-out" />
        </div>
        <div className="flex gap-2">
          <IconButton label="Previous items" onClick={() => page(-1)} disabled={atStart} className="border border-line disabled:opacity-35">
            <PiArrowLeft aria-hidden className="text-lg" />
          </IconButton>
          <IconButton label="Next items" onClick={() => page(1)} disabled={atEnd} className="border border-line disabled:opacity-35">
            <PiArrowRight aria-hidden className="text-lg" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
