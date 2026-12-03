import { useRef, type KeyboardEvent } from "react";
import type { Finish } from "../../types";
import { cn } from "../../lib/cn";

interface SwatchesProps {
  finishes: Finish[];
  value: string;
  onChange: (name: string) => void;
  /** Shown as the group's accessible name, e.g. "Finish for Summit Press". */
  label: string;
  className?: string;
}

/** Finish picker: a radio group of color dots with 44px hit areas and arrow-key navigation. */
export default function Swatches({ finishes, value, onChange, label, className }: SwatchesProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
    const back = event.key === "ArrowLeft" || event.key === "ArrowUp";
    if (!forward && !back) return;
    event.preventDefault();
    const next = (index + (forward ? 1 : -1) + finishes.length) % finishes.length;
    onChange(finishes[next].name);
    refs.current[next]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={label} className={cn("-ml-3 flex flex-wrap", className)}>
      {finishes.map((finish, index) => {
        const selected = finish.name === value;
        return (
          <button
            key={finish.name}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={finish.name}
            title={finish.name}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(finish.name)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className="group/swatch grid size-11 place-items-center rounded-full"
          >
            <span
              aria-hidden
              className={cn(
                "size-5 rounded-full ring-1 ring-ink/20 transition-[box-shadow,transform] duration-300 ease-soft group-hover/swatch:scale-110",
                selected && "ring-2 ring-ink ring-offset-2 ring-offset-card",
              )}
              style={{ backgroundColor: finish.hex }}
            />
          </button>
        );
      })}
    </div>
  );
}
