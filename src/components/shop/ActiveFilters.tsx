import { PiX } from "react-icons/pi";
import { CATEGORY_LABELS, FINISH_FAMILIES, PRICE_MAX, PRICE_MIN, activeFilterCount, type Filters } from "../../lib/catalog";
import { formatPrice } from "../../lib/format";

interface ActiveFiltersProps {
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
  clearAll: () => void;
}

/** Removable chips for every active filter, plus "Clear all". */
export default function ActiveFilters({ filters, update, clearAll }: ActiveFiltersProps) {
  if (activeFilterCount(filters) === 0) return null;

  const chips: { key: string; label: string; remove: () => void }[] = [
    ...(filters.q ? [{ key: "q", label: `“${filters.q}”`, remove: () => update({ q: "" }) }] : []),
    ...filters.categories.map((c) => ({
      key: `c-${c}`,
      label: CATEGORY_LABELS[c],
      remove: () => update({ categories: filters.categories.filter((x) => x !== c) }),
    })),
    ...filters.finishes.map((f) => ({
      key: `f-${f}`,
      label: FINISH_FAMILIES.find((fam) => fam.id === f)?.label ?? f,
      remove: () => update({ finishes: filters.finishes.filter((x) => x !== f) }),
    })),
    ...(filters.min !== PRICE_MIN || filters.max !== PRICE_MAX
      ? [
          {
            key: "price",
            label: `${formatPrice(filters.min)} to ${filters.max >= PRICE_MAX ? `${formatPrice(PRICE_MAX)}+` : formatPrice(filters.max)}`,
            remove: () => update({ min: PRICE_MIN, max: PRICE_MAX }),
          },
        ]
      : []),
    ...(filters.inStock ? [{ key: "stock", label: "In stock", remove: () => update({ inStock: false }) }] : []),
  ];

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Active filters" role="group">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.remove}
          aria-label={`Remove filter: ${chip.label}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-4 text-sm ring-1 ring-line transition-colors hover:ring-ink"
        >
          {chip.label}
          <PiX aria-hidden className="text-muted-2" />
        </button>
      ))}
      <button type="button" onClick={clearAll} className="label inline-flex min-h-11 items-center px-3 underline underline-offset-4">
        Clear all
      </button>
    </div>
  );
}
