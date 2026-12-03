import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiArrowLeft, PiArrowRight, PiPause, PiPlay } from "react-icons/pi";
import IconButton from "../../components/ui/IconButton";
import Reveal from "../../components/ui/Reveal";
import { pressQuotes } from "../../data/press";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";

const ADVANCE_MS = 6000;

/** Auto-advancing press quote carousel. Pauses on hover/focus and has a pause button. */
export default function PressQuotes() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const reduce = useReducedMotion();
  const running = !paused && !interacting;
  const quote = pressQuotes[index];

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % pressQuotes.length), ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [running, index]);

  const go = (step: 1 | -1) => setIndex((i) => (i + step + pressQuotes.length) % pressQuotes.length);

  return (
    <section id="press" aria-labelledby="press-title" className="container-page py-20 lg:py-28">
      <Reveal>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-labelledby="press-title"
          className="mx-auto max-w-4xl text-center"
          onMouseEnter={() => setInteracting(true)}
          onMouseLeave={() => setInteracting(false)}
          onFocus={() => setInteracting(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
          }}
        >
          <h2 id="press-title" className="eyebrow font-sans text-clay-deep">
            In the press
          </h2>

          <div className="relative mt-8 grid min-h-[13rem] place-items-center sm:min-h-[11rem]" aria-live={running ? "off" : "polite"}>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={quote.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${pressQuotes.length}`}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } }}
                exit={{ opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.25 } }}
              >
                <figure>
                  <blockquote className="font-display text-display-md">
                    <p>&ldquo;{quote.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-muted-2">{quote.publication}</figcaption>
                </figure>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            <IconButton label="Previous quote" onClick={() => go(-1)} className="border border-line text-lg">
              <PiArrowLeft aria-hidden />
            </IconButton>
            <IconButton
              label={paused ? "Resume auto-advance" : "Pause auto-advance"}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="border border-line text-lg"
            >
              {paused ? <PiPlay aria-hidden /> : <PiPause aria-hidden />}
            </IconButton>
            <IconButton label="Next quote" onClick={() => go(1)} className="border border-line text-lg">
              <PiArrowRight aria-hidden />
            </IconButton>
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 border-t border-line pt-8">
            {pressQuotes.map((item, i) => {
              const active = i === index;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={active ? "true" : undefined}
                    aria-label={`Show quote from ${item.publication}`}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-4 transition-colors duration-300",
                      active ? "text-ink" : "text-muted-2 hover:text-ink",
                    )}
                  >
                    <span className={item.wordmarkClass}>{item.publication}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-4 bottom-1 h-px origin-left bg-ink transition-transform duration-500 ease-soft",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
