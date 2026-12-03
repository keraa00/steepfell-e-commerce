import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiPause, PiPlay } from "react-icons/pi";
import { announcements } from "../../data/nav";
import { EASE } from "../../lib/motion";

const ROTATE_MS = 5000;

/** Rotating promo strip. Pauses on hover/focus and has an explicit pause control. */
export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const running = !hovered && !paused;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % announcements.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [running]);

  const message = announcements[index];

  return (
    <section
      aria-label="Announcements"
      className="on-dark relative z-[51] bg-forest text-tan-light"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="container-page flex h-11 items-center justify-center gap-2">
        <div className="relative flex h-full min-w-0 flex-1 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={index}
              className="label min-w-0 text-[0.6875rem] sm:text-xs"
              initial={{ opacity: 0, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } }}
              exit={{ opacity: 0, y: reduce ? 0 : -10, transition: { duration: 0.25 } }}
            >
              {message.link ? (
                <Link to={message.link.to} className="group flex min-h-11 min-w-0 items-center gap-3">
                  <span className="truncate">{message.text}</span>
                  <span className="hidden shrink-0 underline decoration-tan/60 underline-offset-4 group-hover:decoration-tan-light sm:inline">
                    {message.link.label}
                  </span>
                </Link>
              ) : (
                <span className="truncate">{message.text}</span>
              )}
            </m.p>
          </AnimatePresence>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume announcements" : "Pause announcements"}
          aria-pressed={paused}
          className="-mr-3 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-sm text-tan transition-colors hover:text-tan-light"
        >
          {paused ? <PiPlay aria-hidden /> : <PiPause aria-hidden />}
        </button>
      </div>
    </section>
  );
}
