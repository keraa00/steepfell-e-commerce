import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { m } from "motion/react";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";
import { panelId, tabId } from "../../lib/tabs";

export interface TabItem {
  id: string;
  label: ReactNode;
}

interface TabListProps {
  /** Prefix for tab/panel ids; must be unique on the page. */
  idBase: string;
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
}

/**
 * ARIA tablist with a sliding pill. Arrow keys / Home / End move focus and
 * select (automatic activation). Render panels with `panelId`/`tabId` from lib/tabs.
 */
export default function TabList({ idBase, items, value, onChange, label, className }: TabListProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next === -1) return;
    event.preventDefault();
    onChange(items[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className={cn("inline-flex rounded-full bg-track p-1", className)}>
      {items.map((item, index) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={tabId(idBase, item.id)}
            aria-selected={selected}
            aria-controls={panelId(idBase, item.id)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "label relative inline-flex h-11 items-center rounded-full px-5 transition-colors duration-300",
              selected ? "text-card" : "text-muted hover:text-ink",
            )}
          >
            {selected && (
              <m.span
                layoutId={`${idBase}-pill`}
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ duration: 0.45, ease: EASE }}
                aria-hidden
              />
            )}
            <span className="relative">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
