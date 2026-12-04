import { useId } from "react";
import { Link } from "react-router";
import { PiArrowRight } from "react-icons/pi";
import { METHODS, METHOD_IDS, MAX_CUPS, MIN_CUPS, ML_PER_CUP, STRENGTHS, calculate, formatVolume, formatWeight, volumeParts, weightParts } from "../../lib/brew";
import { cn } from "../../lib/cn";
import { usePrefs } from "../../store/prefs";
import type { BrewMethod, Strength, Units } from "../../types";
import OptionPills from "../ui/OptionPills";
import QuantityStepper from "../ui/QuantityStepper";
import AnimatedNumber from "./AnimatedNumber";

interface RatioCalculatorProps {
  variant?: "full" | "compact";
  /** Lock the method (e.g. on a product page) instead of showing the picker. */
  method?: BrewMethod;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Coffee-to-water calculator. Method, cups, strength and units persist in the
 * prefs store, so the Brew Lab, home teaser and product pages stay in sync.
 */
export default function RatioCalculator({ variant = "full", method: lockedMethod, tone = "light", className }: RatioCalculatorProps) {
  const id = useId();
  const prefs = usePrefs((s) => s.calculator);
  const setCalculator = usePrefs((s) => s.setCalculator);
  const method = lockedMethod ?? prefs.method;
  const info = METHODS[method];
  const recipe = calculate(method, prefs.cups, prefs.strength);
  const strengthIndex = Math.max(0, STRENGTHS.findIndex((s) => s.id === prefs.strength));
  const coffee = weightParts(recipe.coffeeG, prefs.units);
  const water = volumeParts(recipe.waterMl, prefs.units);
  const compact = variant === "compact";
  const dark = tone === "dark";

  const card = cn("rounded-2xl px-4 py-3", dark ? "bg-forest-deep" : "bg-card ring-1 ring-line");
  const cardLabel = cn("eyebrow text-[0.625rem]", dark ? "text-tan" : "text-muted-2");
  const cardValue = cn("mt-1 font-display", compact ? "text-display-sm" : "text-display-md", dark ? "text-card" : "text-ink");
  const fieldLabel = cn("label", dark ? "text-tan" : "text-muted");

  return (
    <div className={cn(compact ? "space-y-6" : "grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16", className)}>
      <div className="space-y-6">
        {!lockedMethod && (
          <div>
            <p id={`${id}-method`} className={fieldLabel}>
              Method
            </p>
            <OptionPills
              className="mt-3"
              label="Brew method"
              tone={tone}
              value={method}
              onChange={(value) => setCalculator({ method: value as BrewMethod })}
              options={METHOD_IDS.map((m) => ({ value: m, label: METHODS[m].label, hint: compact ? undefined : `1:${METHODS[m].ratio}` }))}
            />
          </div>
        )}

        <div className={cn("flex flex-wrap items-end gap-x-8 gap-y-6", !compact && "flex-col items-start")}>
          <div>
            <p className={fieldLabel}>Cups</p>
            <div className="mt-3 flex items-center gap-3">
              <QuantityStepper
                value={prefs.cups}
                min={MIN_CUPS}
                max={MAX_CUPS}
                onChange={(cups) => setCalculator({ cups })}
                itemName="coffee"
                noun="cups"
                tone={tone}
              />
              <span className={cn("text-xs", dark ? "text-tan" : "text-muted-2")}>{formatVolume(ML_PER_CUP, prefs.units)} each</span>
            </div>
          </div>

          <div className={cn("min-w-0", compact ? "flex-1 basis-48" : "w-full max-w-sm")}>
            <label htmlFor={`${id}-strength`} className={fieldLabel}>
              Strength
            </label>
            <input
              id={`${id}-strength`}
              type="range"
              min={0}
              max={STRENGTHS.length - 1}
              step={1}
              value={strengthIndex}
              aria-valuetext={`${STRENGTHS[strengthIndex].label}, ratio 1 to ${recipe.ratio}`}
              onChange={(event) => setCalculator({ strength: STRENGTHS[Number(event.target.value)].id as Strength })}
              className="range-steps mt-1"
            />
            <div className={cn("-mt-1 flex justify-between text-xs", dark ? "text-tan" : "text-muted-2")} aria-hidden>
              {STRENGTHS.map((s, i) => (
                <span key={s.id} className={cn(i === strengthIndex && (dark ? "font-medium text-card" : "font-medium text-ink"))}>
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {!compact && (
          <div>
            <p className={fieldLabel}>Units</p>
            <OptionPills
              className="mt-3"
              label="Units"
              tone={tone}
              value={prefs.units}
              onChange={(value) => setCalculator({ units: value as Units })}
              options={[
                { value: "metric", label: "Grams & ml" },
                { value: "imperial", label: "Ounces & fl oz" },
              ]}
            />
          </div>
        )}
      </div>

      <div>
        <dl className={cn("grid grid-cols-2 gap-3", compact && "sm:grid-cols-4")}>
          <div className={card}>
            <dt className={cardLabel}>Coffee</dt>
            <dd className={cardValue}>
              <AnimatedNumber value={coffee.value} decimals={coffee.decimals} /> <span className="text-[0.6em]">{coffee.unit}</span>
            </dd>
          </div>
          <div className={card}>
            <dt className={cardLabel}>Water</dt>
            <dd className={cardValue}>
              <AnimatedNumber value={water.value} decimals={water.decimals} /> <span className="text-[0.6em]">{water.unit}</span>
            </dd>
          </div>
          <div className={card}>
            <dt className={cardLabel}>Ratio</dt>
            <dd className={cardValue}>
              1:<AnimatedNumber value={recipe.ratio} />
            </dd>
          </div>
          <div className={card}>
            <dt className={cardLabel}>Grind</dt>
            <dd className={cardValue}>{info.grind}</dd>
            {!compact && <dd className="mt-0.5 text-xs text-muted-2">{info.grindHint}</dd>}
          </div>
        </dl>

        {!compact && (
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between gap-2 border-b border-line py-2">
              <dt className="text-muted">Water</dt>
              <dd>{info.water}</dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-line py-2">
              <dt className="text-muted">Brew time</dt>
              <dd>{info.time}</dd>
            </div>
          </dl>
        )}

        <p className="sr-only" aria-live="polite">
          {`${info.label}: ${formatWeight(recipe.coffeeG, prefs.units)} of coffee to ${formatVolume(recipe.waterMl, prefs.units)} of water, ratio 1 to ${recipe.ratio}, ${info.grind.toLowerCase()} grind.`}
        </p>

        {compact && (
          <Link
            to={`/brew-lab?method=${method}#timer`}
            className={cn(
              "label group mt-6 inline-flex h-12 items-center gap-2 rounded-full px-6 transition-colors",
              dark ? "bg-card text-forest hover:bg-tan-light" : "bg-ink text-card hover:bg-forest",
            )}
          >
            Start the guided timer
            <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}
