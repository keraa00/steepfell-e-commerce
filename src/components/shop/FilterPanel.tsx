import type { ReactNode } from "react";
import { CATEGORIES, CATEGORY_LABELS, FINISH_FAMILIES, type Filters } from "../../lib/catalog";
import { cn } from "../../lib/cn";
import type { Category } from "../../types";
import PriceRange from "./PriceRange";

interface FilterPanelProps {
  filters: Filters;
  update: (patch: Partial<Filters>, options?: { replace?: boolean }) => void;
  counts: Record<Category, number>;
  /** Prefix so the desktop sidebar and mobile sheet don't share ids. */
  idPrefix: string;
}

const toggle = <T,>(list: readonly T[], value: T): T[] => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line py-6 first:border-t-0 first:pt-0">
      <legend className="eyebrow float-left mb-3 w-full font-sans text-muted">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

/** Category, price, finish and availability filters. Every change writes to the URL. */
export default function FilterPanel({ filters, update, counts, idPrefix }: FilterPanelProps) {
  return (
    <div>
      <Section title="Category">
        <ul className="space-y-0.5">
          {CATEGORIES.map((category) => {
            const id = `${idPrefix}-cat-${category}`;
            const checked = filters.categories.includes(category);
            return (
              <li key={category}>
                <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 -mx-2 hover:bg-sand/70">
                  <input
                    id={id}
                    type="checkbox"
                    checked={checked}
                    onChange={() => update({ categories: toggle(filters.categories, category) })}
                    className="size-5 accent-ink"
                  />
                  <span className="flex-1">{CATEGORY_LABELS[category]}</span>
                  <span className="text-xs tabular-nums text-muted-2">{counts[category]}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Price">
        <PriceRange min={filters.min} max={filters.max} onChange={(min, max) => update({ min, max }, { replace: true })} />
      </Section>

      <Section title="Finish">
        <ul className="flex flex-wrap gap-2">
          {FINISH_FAMILIES.map((family) => {
            const id = `${idPrefix}-finish-${family.id}`;
            const checked = filters.finishes.includes(family.id);
            return (
              <li key={family.id}>
                <input
                  id={id}
                  type="checkbox"
                  checked={checked}
                  onChange={() => update({ finishes: toggle(filters.finishes, family.id) })}
                  className="peer sr-only"
                />
                <label
                  htmlFor={id}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 text-sm ring-1 transition-colors",
                    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ring)]",
                    checked ? "bg-ink text-card ring-ink" : "bg-card ring-line hover:ring-ink",
                  )}
                >
                  <span aria-hidden className="size-4 rounded-full ring-1 ring-ink/20" style={{ backgroundColor: family.hex }} />
                  {family.label}
                </label>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Availability">
        <label htmlFor={`${idPrefix}-stock`} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 -mx-2 hover:bg-sand/70">
          <input
            id={`${idPrefix}-stock`}
            type="checkbox"
            checked={filters.inStock}
            onChange={() => update({ inStock: !filters.inStock })}
            className="size-5 accent-ink"
          />
          In stock only
        </label>
      </Section>
    </div>
  );
}
