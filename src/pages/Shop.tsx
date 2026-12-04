import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { PiFadersHorizontal, PiMagnifyingGlass, PiSparkle, PiX } from "react-icons/pi";
import Overlay from "../components/overlay/Overlay";
import ActiveFilters from "../components/shop/ActiveFilters";
import FilterPanel from "../components/shop/FilterPanel";
import ProductGrid, { ProductGridSkeleton } from "../components/shop/ProductGrid";
import Breadcrumbs, { type Crumb } from "../components/ui/Breadcrumbs";
import Button from "../components/ui/Button";
import IconButton from "../components/ui/IconButton";
import Seo from "../components/ui/Seo";
import { productById, products } from "../data/products";
import { CATEGORY_LABELS, SORTS, activeFilterCount, applyFilters, categoryCounts, type SortId } from "../lib/catalog";
import { useShopFilters } from "../lib/hooks/useShopFilters";
import { pluralize } from "../lib/format";
import { useQuiz } from "../store/quiz";

const INTROS: Record<string, string> = {
  all: "Grit-free presses, pour over and cold brew gear, built for the trail, the café and home.",
  "french-press": "Full-bodied coffee with a double micro-filter that keeps every last ground out of your cup.",
  "pour-over": "A flat bed, a steady pour and a bright, balanced cup.",
  "cold-brew": "Steep overnight for smooth, low-acid coffee all week.",
  accessories: "Filters and extras to keep your setup brewing.",
};

/** Debounced search box that keeps the `q` URL param in sync. */
function SearchBox({ value, onSearch }: { value: string; onSearch: (q: string) => void }) {
  const [text, setText] = useState(value);
  const timer = useRef(0);

  useEffect(() => setText(value), [value]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className="relative flex-1 sm:max-w-xs">
      <label htmlFor="shop-search" className="sr-only">
        Search products
      </label>
      <PiMagnifyingGlass aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted-2" />
      <input
        id="shop-search"
        type="search"
        value={text}
        placeholder="Search the shop"
        autoComplete="off"
        onChange={(event) => {
          const next = event.target.value;
          setText(next);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => onSearch(next.trim()), 250);
        }}
        className="h-12 w-full rounded-full bg-card pl-11 pr-4 ring-1 ring-line outline-none transition-shadow placeholder:text-muted-2 focus:ring-2 focus:ring-ink"
      />
    </div>
  );
}

export default function Shop() {
  const { filters, update, clearAll } = useShopFilters();
  const [sheetOpen, setSheetOpen] = useState(false);
  const quizResult = useQuiz((s) => s.result);
  const match = quizResult ? productById.get(quizResult.productId) : undefined;

  const resultCount = useMemo(() => applyFilters(products, filters).length, [filters]);
  const counts = useMemo(() => categoryCounts(products, filters), [filters]);
  const activeCount = activeFilterCount(filters);

  const single = filters.categories.length === 1 ? filters.categories[0] : null;
  const title = single ? CATEGORY_LABELS[single] : "All products";
  const crumbs: Crumb[] = [{ label: "Home", to: "/" }, { label: "Shop", to: single ? "/shop" : undefined }];
  if (single) crumbs.push({ label: CATEGORY_LABELS[single] });

  return (
    <>
      <Seo title={single ? `${title}` : "Shop"} description={INTROS[single ?? "all"]} />

      <div className="container-page pb-24 pt-6 lg:pt-10">
        <Breadcrumbs items={crumbs} />

        <header className="mt-4 max-w-2xl">
          <p className="eyebrow text-clay-deep">Shop</p>
          <h1 className="mt-3 text-display-xl">{title}</h1>
          <p className="mt-4 text-lead text-muted">{INTROS[single ?? "all"]}</p>
        </header>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-b border-line pb-5">
          <SearchBox value={filters.q} onSearch={(q) => update({ q }, { replace: true })} />
          <div className="ml-auto flex items-center gap-2">
            <label htmlFor="shop-sort" className="sr-only">
              Sort by
            </label>
            <select
              id="shop-sort"
              value={filters.sort}
              onChange={(event) => update({ sort: event.target.value as SortId })}
              className="h-12 rounded-full bg-card px-5 text-sm ring-1 ring-line outline-none focus:ring-2 focus:ring-ink"
            >
              {SORTS.map((sort) => (
                <option key={sort.id} value={sort.id}>
                  {sort.label}
                </option>
              ))}
            </select>
            <Button onClick={() => setSheetOpen(true)} variant="outline" className="lg:hidden" aria-haspopup="dialog">
              <PiFadersHorizontal aria-hidden className="text-base" />
              Filters{activeCount > 0 ? ` (${activeCount})` : ""}
            </Button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-muted-2">
            {pluralize(resultCount, "product")}
          </p>
          {match ? (
            <Link
              to={`/product/${match.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-4 text-sm ring-1 ring-line transition-colors hover:ring-ink"
            >
              <PiSparkle aria-hidden className="text-clay-deep" />
              Your match: <span className="font-medium">{match.shortName}</span>
            </Link>
          ) : (
            <Link to="/brew-lab#quiz" className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
              <PiSparkle aria-hidden className="text-clay-deep" />
              Not sure? Find your brewer
            </Link>
          )}
        </div>
        <ActiveFilters filters={filters} update={update} clearAll={clearAll} />

        <div className="mt-6 grid gap-10 lg:grid-cols-[15rem_1fr] xl:gap-14">
          <aside aria-label="Filters" className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
              <FilterPanel filters={filters} update={update} counts={counts} idPrefix="side" />
            </div>
          </aside>
          <div>
            <Suspense fallback={<ProductGridSkeleton />}>
              <ProductGrid filters={filters} onClear={clearAll} />
            </Suspense>
          </div>
        </div>
      </div>

      <Overlay open={sheetOpen} onClose={() => setSheetOpen(false)} label="Filters" variant="bottom">
        <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-2">
          <h2 className="font-display text-display-sm">Filters</h2>
          <IconButton label="Close filters" onClick={() => setSheetOpen(false)} className="-mr-2.5">
            <PiX aria-hidden />
          </IconButton>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6" data-lenis-prevent>
          <FilterPanel filters={filters} update={update} counts={counts} idPrefix="sheet" />
        </div>
        <div className="flex shrink-0 gap-3 border-t border-line px-5 py-4">
          <Button onClick={clearAll} variant="ghost" disabled={activeCount === 0}>
            Clear all
          </Button>
          <Button onClick={() => setSheetOpen(false)} variant="primary" className="flex-1">
            Show {pluralize(resultCount, "result")}
          </Button>
        </div>
      </Overlay>
    </>
  );
}
