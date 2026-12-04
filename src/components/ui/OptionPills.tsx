import { useRef, type KeyboardEvent } from "react";
import { cn } from "../../lib/cn";

interface Option {
  value: string;
  label: string;
  hint?: string;
}

interface OptionPillsProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  /** "dark" for use on forest cards. */
  tone?: "light" | "dark";
  className?: string;
}

/** Single-choice pill group (radiogroup with arrow-key navigation), e.g. sizes. */
export default function OptionPills({ options, value, onChange, label, tone = "light", className }: OptionPillsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
    const back = event.key === "ArrowLeft" || event.key === "ArrowUp";
    if (!forward && !back) return;
    event.preventDefault();
    const next = (index + (forward ? 1 : -1) + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "inline-flex min-h-11 flex-col items-start justify-center rounded-2xl px-4 py-2 text-left text-sm ring-1 transition-colors duration-300",
              tone === "dark"
                ? selected
                  ? "bg-card text-forest ring-card"
                  : "bg-transparent text-tan-light ring-tan/45 hover:ring-tan-light"
                : selected
                  ? "bg-ink text-card ring-ink"
                  : "bg-card text-ink ring-line hover:ring-ink",
            )}
          >
            <span className="font-medium">{option.label}</span>
            {option.hint && (
              <span className={cn("text-xs", tone === "dark" ? (selected ? "text-muted" : "text-tan") : selected ? "text-tan-light" : "text-muted-2")}>
                {option.hint}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
