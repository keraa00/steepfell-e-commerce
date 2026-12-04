import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiArrowCounterClockwise, PiBell, PiBellSlash, PiCheck, PiPause, PiPlay, PiSkipForward } from "react-icons/pi";
import { brewPhases, formatVolume, formatWeight, type Recipe } from "../../lib/brew";
import { chime, primeAudio } from "../../lib/chime";
import { cn } from "../../lib/cn";
import { formatClock } from "../../lib/format";
import { EASE } from "../../lib/motion";
import { usePrefs } from "../../store/prefs";
import type { BrewMethod, BrewPhase, Units } from "../../types";

interface BrewTimerProps {
  method: BrewMethod;
  recipe: Recipe;
  units: Units;
  /** Fixed phases (e.g. from a guide) instead of the method's defaults. */
  phases?: BrewPhase[];
  tone?: "light" | "dark";
  /** Ring above the controls, for narrow sidebars. */
  stacked?: boolean;
  className?: string;
}

type Status = "idle" | "running" | "paused" | "done";

interface TimerState {
  status: Status;
  index: number;
  remainingMs: number;
}

const RADIUS = 88;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const TICK_MS = 200;

function ColdBrewReminder({ recipe, units, dark }: { recipe: Recipe; units: Units; dark: boolean }) {
  const [now] = useState(() => Date.now());
  const time = new Intl.DateTimeFormat("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" });
  const steps = [
    `Combine ${formatWeight(recipe.coffeeG, units)} of extra-coarse coffee with ${formatVolume(recipe.waterMl, units)} of cold, filtered water.`,
    "Stir until every ground is wet, then cap it.",
    "Refrigerate for 12 to 18 hours. Longer makes a stronger concentrate.",
    "Press, pour over ice and dilute 1:1 with water or milk.",
  ];
  return (
    <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
      <div
        className={cn(
          "mx-auto grid size-56 place-items-center rounded-full text-center ring-[10px]",
          dark ? "bg-forest-deep ring-tan/25" : "bg-card ring-track",
        )}
      >
        <div>
          <p className={cn("eyebrow", dark ? "text-tan" : "text-muted-2")}>Steep</p>
          <p className={cn("mt-1 font-display text-display-lg", dark ? "text-card" : "text-ink")}>12 to 18 h</p>
        </div>
      </div>
      <div>
        <p className={cn("font-display text-display-sm", dark ? "text-card" : "text-ink")}>Cold brew takes its time.</p>
        <p className={cn("mt-2 text-sm", dark ? "text-tan-light" : "text-muted")}>
          Start now and it&rsquo;s ready between <strong className="font-medium">{time.format(now + 12 * 3600e3)}</strong> and{" "}
          <strong className="font-medium">{time.format(now + 18 * 3600e3)}</strong>. Set a reminder on your phone.
        </p>
        <ol className="mt-6 space-y-3">
          {steps.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm">
              <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-xs", dark ? "bg-card text-forest" : "bg-ink text-card")}>
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Phased countdown with a progress ring, per-phase instructions and an optional chime. */
export default function BrewTimer({ method, recipe, units, phases: fixedPhases, tone = "light", stacked = false, className }: BrewTimerProps) {
  const dark = tone === "dark";
  const reduce = useReducedMotion();
  const chimeOn = usePrefs((s) => s.chime);
  const setChime = usePrefs((s) => s.setChime);
  const { coffeeG, waterMl, ratio } = recipe;
  const phases = useMemo(
    () => fixedPhases ?? brewPhases(method, { coffeeG, waterMl, ratio }, units),
    [fixedPhases, method, coffeeG, waterMl, ratio, units],
  );
  const phasesRef = useRef(phases);
  const durationsKey = phases.map((p) => `${p.id}:${p.seconds}`).join("|");
  const [state, setState] = useState<TimerState>({ status: "idle", index: 0, remainingMs: (phases[0]?.seconds ?? 0) * 1000 });
  const [announcement, setAnnouncement] = useState("");
  const previous = useRef(state);
  const chimeRef = useRef(chimeOn);

  useEffect(() => {
    chimeRef.current = chimeOn;
    phasesRef.current = phases;
  }, [chimeOn, phases]);

  // A different method (different phases) resets the timer.
  useEffect(() => {
    setState({ status: "idle", index: 0, remainingMs: (phases[0]?.seconds ?? 0) * 1000 });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the phase durations change
  }, [durationsKey]);

  // The countdown itself: real elapsed time, so pauses and slow tabs stay accurate.
  useEffect(() => {
    if (state.status !== "running") return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const elapsed = now - last;
      last = now;
      setState((s) => {
        if (s.status !== "running") return s;
        const list = phasesRef.current;
        let { index, remainingMs } = s;
        remainingMs -= elapsed;
        while (remainingMs <= 0) {
          if (index >= list.length - 1) return { status: "done", index, remainingMs: 0 };
          index += 1;
          remainingMs += list[index].seconds * 1000;
        }
        return { status: "running", index, remainingMs };
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [state.status]);

  // Side effects of phase changes: chime + screen reader announcement.
  useEffect(() => {
    const prev = previous.current;
    previous.current = state;
    if (state.status === "done" && prev.status !== "done") {
      if (chimeRef.current) chime(true);
      setAnnouncement("Brew complete. Pour and enjoy.");
    } else if (state.status === "running" && (state.index !== prev.index || prev.status === "idle")) {
      if (chimeRef.current && prev.status === "running") chime();
      const phase = phases[state.index];
      setAnnouncement(`${phase.label}: ${phase.instruction}`);
    }
  }, [state, phases]);

  if (method === "cold-brew" && !fixedPhases) {
    return (
      <div className={className}>
        <ColdBrewReminder recipe={recipe} units={units} dark={dark} />
      </div>
    );
  }

  const phase = phases[state.index];
  const total = phase ? phase.seconds * 1000 : 1;
  const progress = state.status === "done" ? 1 : state.status === "idle" ? 0 : 1 - state.remainingMs / total;

  const start = () => {
    primeAudio();
    setState((s) =>
      s.status === "done" || s.status === "idle"
        ? { status: "running", index: 0, remainingMs: phases[0].seconds * 1000 }
        : { ...s, status: "running" },
    );
  };
  const pause = () => setState((s) => ({ ...s, status: "paused" }));
  const reset = () => {
    setState({ status: "idle", index: 0, remainingMs: phases[0].seconds * 1000 });
    setAnnouncement("Timer reset.");
  };
  const skip = () =>
    setState((s) =>
      s.index >= phases.length - 1 ? { ...s, status: "done", remainingMs: 0 } : { ...s, index: s.index + 1, remainingMs: phases[s.index + 1].seconds * 1000 },
    );

  const primaryLabel = state.status === "running" ? "Pause" : state.status === "paused" ? "Resume" : state.status === "done" ? "Brew again" : "Start brewing";

  return (
    <div className={cn("grid items-center", stacked ? "gap-6" : "gap-10 md:grid-cols-[auto_1fr] md:gap-14", className)}>
      <div className={cn("relative mx-auto", stacked ? "size-52" : "size-64 sm:size-72")}>
        <svg viewBox="0 0 200 200" className="size-full -rotate-90" aria-hidden>
          <circle cx="100" cy="100" r={RADIUS} fill="none" strokeWidth="8" className={dark ? "stroke-forest-deep" : "stroke-track"} />
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            className={cn(dark ? "stroke-tan-light" : "stroke-clay", !reduce && "transition-[stroke-dashoffset] duration-200 ease-linear")}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className={cn("eyebrow", dark ? "text-tan" : "text-muted-2")}>
              {state.status === "done" ? "Done" : phase?.label}
            </p>
            <p role="timer" aria-live="off" className={cn("mt-1 font-display text-display-xl tabular-nums", dark ? "text-card" : "text-ink")}>
              {state.status === "done" ? <PiCheck aria-label="Complete" className="mx-auto" /> : formatClock(state.remainingMs / 1000)}
            </p>
            <p className={cn("mt-1 text-xs", dark ? "text-tan" : "text-muted-2")}>
              Step {Math.min(state.index + 1, phases.length)} of {phases.length}
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className={stacked ? "min-h-[5rem]" : "min-h-[6.5rem]"}>
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={state.status === "done" ? "done" : state.index}
              className={cn(stacked ? "text-sm" : "text-lead", dark ? "text-tan-light" : "text-muted")}
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              {state.status === "done" ? "That's it. Pour and enjoy, and the filter keeps it from turning bitter." : phase?.instruction}
            </m.p>
          </AnimatePresence>
        </div>

        <ol className="mt-6 flex flex-wrap gap-2" aria-label="Brew steps">
          {phases.map((p, i) => {
            const done = state.status === "done" || i < state.index;
            const current = state.status !== "done" && state.status !== "idle" && i === state.index;
            return (
              <li
                key={p.id}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs ring-1",
                  dark
                    ? current
                      ? "bg-card text-forest ring-card"
                      : done
                        ? "text-tan-light ring-tan/45"
                        : "text-tan ring-tan/25"
                    : current
                      ? "bg-ink text-card ring-ink"
                      : done
                        ? "text-ink ring-line"
                        : "text-muted-2 ring-line",
                )}
              >
                {done && <PiCheck aria-hidden />}
                {p.label} · {formatClock(p.seconds)}
                {done && <span className="sr-only">(done)</span>}
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={state.status === "running" ? pause : start}
            className={cn(
              "label inline-flex h-12 items-center gap-2 rounded-full px-6 transition-colors",
              dark ? "bg-card text-forest hover:bg-tan-light" : "bg-clay text-card hover:bg-clay-deep",
            )}
          >
            {state.status === "running" ? <PiPause aria-hidden /> : <PiPlay aria-hidden />}
            {primaryLabel}
          </button>
          {(state.status === "running" || state.status === "paused") && (
            <button
              type="button"
              onClick={skip}
              className={cn(
                "label inline-flex h-12 items-center gap-2 rounded-full px-5 ring-1 transition-colors",
                dark ? "text-tan-light ring-tan/45 hover:ring-tan-light" : "text-ink ring-line hover:ring-ink",
              )}
            >
              <PiSkipForward aria-hidden />
              Next step
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            disabled={state.status === "idle"}
            className={cn(
              "label inline-flex h-12 items-center gap-2 rounded-full px-5 ring-1 transition-colors disabled:opacity-40",
              dark ? "text-tan-light ring-tan/45 hover:ring-tan-light" : "text-ink ring-line hover:ring-ink",
            )}
          >
            <PiArrowCounterClockwise aria-hidden />
            Reset
          </button>
          <button
            type="button"
            role="switch"
            aria-checked={chimeOn}
            onClick={() => setChime(!chimeOn)}
            className={cn("label inline-flex h-12 items-center gap-2 rounded-full px-4 transition-colors", dark ? "text-tan-light hover:bg-forest-deep" : "text-muted hover:bg-sand")}
          >
            {chimeOn ? <PiBell aria-hidden className="text-base" /> : <PiBellSlash aria-hidden className="text-base" />}
            Chime {chimeOn ? "on" : "off"}
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    </div>
  );
}
