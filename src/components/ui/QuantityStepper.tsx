import { PiMinus, PiPlus } from "react-icons/pi";
import { cn } from "../../lib/cn";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Used in the accessible names, e.g. "Summit Press". */
  itemName: string;
  size?: "md" | "lg";
  tone?: "light" | "dark";
  /** Accessible noun, e.g. "Quantity" or "Cups". */
  noun?: string;
  className?: string;
}

/** − value + stepper with 44px buttons. */
export default function QuantityStepper({ value, onChange, min = 1, max = 10, itemName, size = "md", tone = "light", noun = "quantity", className }: QuantityStepperProps) {
  const hover = tone === "dark" ? "hover:bg-forest-deep" : "hover:bg-sand";
  return (
    <div role="group" aria-label={`${noun[0].toUpperCase()}${noun.slice(1)} of ${itemName}`} className={cn("inline-flex shrink-0 items-center rounded-full px-1 ring-1", tone === "dark" ? "ring-tan/45" : "ring-line", size === "lg" ? "h-14" : "h-11", className)}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease ${noun} of ${itemName}`}
        className={cn("grid size-11 place-items-center rounded-full transition-colors disabled:opacity-35 disabled:hover:bg-transparent", hover)}
      >
        <PiMinus aria-hidden />
      </button>
      <output aria-live="polite" aria-label={`${noun[0].toUpperCase()}${noun.slice(1)} ${value}`} className="w-7 text-center text-sm font-medium tabular-nums">
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase ${noun} of ${itemName}`}
        className={cn("grid size-11 place-items-center rounded-full transition-colors disabled:opacity-35 disabled:hover:bg-transparent", hover)}
      >
        <PiPlus aria-hidden />
      </button>
    </div>
  );
}
