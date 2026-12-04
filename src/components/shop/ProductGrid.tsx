import { use, useMemo } from "react";
import { Link } from "react-router";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiMagnifyingGlass } from "react-icons/pi";
import { fetchProducts } from "../../data/api";
import { CATEGORIES, CATEGORY_LABELS, applyFilters, matchingFinish, type Filters } from "../../lib/catalog";
import { EASE } from "../../lib/motion";
import ProductCard from "../product/ProductCard";
import Button from "../ui/Button";
import { ProductCardSkeleton } from "../ui/Skeleton";

const CARD_SIZES = "(min-width: 1280px) 24vw, (min-width: 1024px) 34vw, 46vw";
const GRID = "grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 xl:grid-cols-3 xl:gap-x-6";

/** Product results with layout-animated reordering. Suspends on the (fake) product fetch. */
export default function ProductGrid({ filters, onClear }: { filters: Filters; onClear: () => void }) {
  const all = use(fetchProducts());
  const reduce = useReducedMotion();
  const results = useMemo(() => applyFilters(all, filters), [all, filters]);

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-card bg-card px-6 py-16 text-center ring-1 ring-line">
        <span className="grid size-14 place-items-center rounded-full bg-sand text-2xl text-forest">
          <PiMagnifyingGlass aria-hidden />
        </span>
        <h2 className="mt-5 text-display-md">Nothing matches, yet.</h2>
        <p className="mt-3 max-w-sm text-muted">Try removing a filter or searching for something else. Or start from a brew method:</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/shop?category=${c}`} className="inline-flex min-h-11 items-center rounded-full bg-sand px-4 text-sm hover:bg-track">
              {CATEGORY_LABELS[c]}
            </Link>
          ))}
        </div>
        <Button onClick={onClear} variant="primary" className="mt-8">
          Clear all filters
        </Button>
      </div>
    );
  }

  return (
    <>
      <h2 className="sr-only">Products</h2>
      <ul className={GRID}>
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((product, index) => (
            <m.li
              key={product.id}
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <ProductCard
                key={filters.finishes.join(",")}
                product={product}
                sizes={CARD_SIZES}
                initialFinish={matchingFinish(product, filters.finishes)}
                priority={index < 2}
              />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}

export function ProductGridSkeleton() {
  return (
    <ul className={GRID} aria-busy="true" aria-label="Loading products">
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i}>
          <ProductCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
