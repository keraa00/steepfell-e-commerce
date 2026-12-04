import { useEffect, useRef, useState } from "react";
import { PRICE_MAX, PRICE_MIN, PRICE_STEP } from "../../lib/catalog";
import { formatPrice } from "../../lib/format";

interface PriceRangeProps {
  min: number;
  max: number;
  onChange: (min: number, max: number) => void;
}

const pct = (value: number) => ((value - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
const label = (value: number) => (value >= PRICE_MAX ? `${formatPrice(PRICE_MAX)}+` : formatPrice(value));

/** Two-thumb price slider built from two native range inputs (keyboard and screen reader friendly). */
export default function PriceRange({ min, max, onChange }: PriceRangeProps) {
  const [lo, setLo] = useState(min);
  const [hi, setHi] = useState(max);
  const timer = useRef(0);

  // Follow outside changes (e.g. "Clear all").
  useEffect(() => {
    setLo(min);
    setHi(max);
  }, [min, max]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const commit = (nextLo: number, nextHi: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => onChange(nextLo, nextHi), 200);
  };

  return (
    <div>
      <p className="flex justify-between text-sm" aria-hidden>
        <span>{label(lo)}</span>
        <span>{label(hi)}</span>
      </p>
      <div className="dual-range mt-1">
        <div className="absolute inset-x-[22px] top-1/2 h-1 -translate-y-1/2 rounded-full bg-track" aria-hidden>
          <div className="absolute inset-y-0 rounded-full bg-ink" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        </div>
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={lo}
          aria-label="Minimum price"
          aria-valuetext={label(lo)}
          onChange={(event) => {
            const next = Math.min(Number(event.target.value), hi - PRICE_STEP);
            setLo(next);
            commit(next, hi);
          }}
        />
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={hi}
          aria-label="Maximum price"
          aria-valuetext={label(hi)}
          onChange={(event) => {
            const next = Math.max(Number(event.target.value), lo + PRICE_STEP);
            setHi(next);
            commit(lo, next);
          }}
        />
      </div>
    </div>
  );
}
