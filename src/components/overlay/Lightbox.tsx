import { useEffect, useRef } from "react";
import { AnimatePresence, m, useReducedMotion, type PanInfo } from "motion/react";
import { PiArrowLeft, PiArrowRight, PiX } from "react-icons/pi";
import { EASE } from "../../lib/motion";
import type { Picture as PictureData } from "../../types";
import IconButton from "../ui/IconButton";
import Picture from "../ui/Picture";
import Overlay from "./Overlay";

export interface LightboxItem {
  id: string;
  image: PictureData;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  /** Open item index, or null when closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const SWIPE_DISTANCE = 70;

/** Full-screen photo viewer with arrow keys, buttons and swipe. */
export default function Lightbox({ items, index, onIndexChange, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const open = index !== null;
  const item = open ? items[index] : null;
  const direction = useRef(1);

  const go = (step: 1 | -1) => {
    if (index === null) return;
    direction.current = step;
    onIndexChange((index + step + items.length) % items.length);
  };

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const step = event.key === "ArrowRight" ? 1 : -1;
        direction.current = step;
        onIndexChange((index + step + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onIndexChange]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE) go(1);
    else if (info.offset.x > SWIPE_DISTANCE) go(-1);
  };

  const offset = reduce ? 0 : 48;

  return (
    <Overlay
      open={open}
      onClose={onClose}
      label={open ? `Photo ${index + 1} of ${items.length}` : "Photo viewer"}
      variant="lightbox"
      initialFocusRef={closeRef}
    >
      {item && (
        <>
          <IconButton ref={closeRef} label="Close photo viewer" onClick={onClose} className="pointer-events-auto absolute right-3 top-3 text-card hover:bg-card/10">
            <PiX aria-hidden />
          </IconButton>

          <figure className="pointer-events-auto flex w-full max-w-4xl flex-col items-center gap-4">
            <div className="relative grid w-full place-items-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={direction.current}>
                <m.div
                  key={item.id}
                  custom={direction.current}
                  className="touch-pan-y"
                  initial={{ opacity: 0, x: direction.current * offset }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } }}
                  exit={{ opacity: 0, x: -direction.current * offset, transition: { duration: 0.25 } }}
                  drag={reduce ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={onDragEnd}
                >
                  <Picture
                    src={item.image}
                    alt={item.alt}
                    sizes="(min-width: 900px) 56rem, 92vw"
                    draggable={false}
                    imgClassName="max-h-[72dvh] w-auto rounded-[14px] object-contain"
                  />
                </m.div>
              </AnimatePresence>
            </div>
            <figcaption className="flex w-full items-center justify-between gap-4 text-sm text-tan-light">
              <span>{item.caption}</span>
              <span className="label shrink-0 text-tan" aria-hidden>
                {(index ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
          </figure>

          <IconButton label="Previous photo" onClick={() => go(-1)} className="pointer-events-auto absolute left-2 top-1/2 -translate-y-1/2 bg-ink/40 text-card hover:bg-ink/70 md:left-6">
            <PiArrowLeft aria-hidden />
          </IconButton>
          <IconButton label="Next photo" onClick={() => go(1)} className="pointer-events-auto absolute right-2 top-1/2 -translate-y-1/2 bg-ink/40 text-card hover:bg-ink/70 md:right-6">
            <PiArrowRight aria-hidden />
          </IconButton>
        </>
      )}
    </Overlay>
  );
}
