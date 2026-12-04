import { useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { PiArrowElbowDownLeft, PiArrowRight, PiBookOpen, PiFileText, PiMagnifyingGlass, PiX } from "react-icons/pi";
import { guides } from "../../data/guides";
import { bestSellerIds, productById, products } from "../../data/products";
import { CATEGORY_LABELS } from "../../lib/catalog";
import { cn } from "../../lib/cn";
import { fuzzySearch, highlightParts, type Searchable } from "../../lib/fuzzy";
import { finishImages, priceRange } from "../../lib/product";
import { formatPrice } from "../../lib/format";
import type { Guide, Product } from "../../types";
import IconButton from "../ui/IconButton";
import Picture from "../ui/Picture";

interface PageEntry {
  title: string;
  description: string;
  to: string;
}

const PAGES: PageEntry[] = [
  { title: "Brew Lab", description: "Ratio calculator, guided timer and quiz", to: "/brew-lab" },
  { title: "Find your brewer", description: "60-second quiz", to: "/brew-lab#quiz" },
  { title: "Brew guides", description: "Step-by-step recipes", to: "/guides" },
  { title: "Our story", description: "Why we make coffee gear for real life", to: "/our-story" },
  { title: "Shipping & returns", description: "Free U.S. shipping on orders $49+", to: "/help#shipping" },
  { title: "Our guarantee", description: "30 days to love it", to: "/help#guarantee" },
  { title: "FAQ", description: "Answers to common questions", to: "/help#faq" },
  { title: "Wishlist", description: "Products you've saved", to: "/wishlist" },
];

type Result =
  | { kind: "product"; product: Product }
  | { kind: "guide"; guide: Guide }
  | { kind: "page"; page: PageEntry }
  | { kind: "shop"; query: string };

const productIndex: Searchable<Product>[] = products.map((p) => ({
  item: p,
  title: p.shortName,
  extra: [p.name, p.tagline, CATEGORY_LABELS[p.category], ...p.keywords, ...p.finishes.map((f) => f.name)].join(" "),
}));
const guideIndex: Searchable<Guide>[] = guides.map((g) => ({ item: g, title: g.title, extra: `${g.summary} ${g.method} ${g.gear.join(" ")}` }));
const pageIndex: Searchable<PageEntry>[] = PAGES.map((p) => ({ item: p, title: p.title, extra: p.description }));

function Highlight({ text, query }: { text: string; query: string }) {
  const parts = highlightParts(text, query);
  if (!parts) return <>{text}</>;
  return (
    <>
      {parts[0]}
      <mark className="rounded bg-tan-light/80 px-0.5 text-ink">{parts[1]}</mark>
      {parts[2]}
    </>
  );
}

function resultHref(result: Result): string {
  switch (result.kind) {
    case "product":
      return `/product/${result.product.slug}`;
    case "guide":
      return `/guides/${result.guide.slug}`;
    case "page":
      return result.page.to;
    case "shop":
      return `/shop?q=${encodeURIComponent(result.query)}`;
  }
}

/**
 * Search dialog body: fuzzy results over products, guides and pages, as an
 * ARIA combobox (↑/↓ to move, Enter to open). Lazy-loaded on first open.
 */
export default function SearchPanel({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const trimmed = query.trim();

  const groups = useMemo(() => {
    if (!trimmed) {
      return [
        { label: "Popular", results: bestSellerIds.slice(0, 4).map((id) => ({ kind: "product", product: productById.get(id)! }) as Result) },
        { label: "Guides", results: guides.slice(0, 3).map((guide) => ({ kind: "guide", guide }) as Result) },
      ];
    }
    return [
      { label: "Products", results: fuzzySearch(trimmed, productIndex, 5).map((product) => ({ kind: "product", product }) as Result) },
      { label: "Guides", results: fuzzySearch(trimmed, guideIndex, 3).map((guide) => ({ kind: "guide", guide }) as Result) },
      { label: "Pages", results: fuzzySearch(trimmed, pageIndex, 3).map((page) => ({ kind: "page", page }) as Result) },
      { label: "", results: [{ kind: "shop", query: trimmed } as Result] },
    ].filter((g) => g.results.length > 0);
  }, [trimmed]);

  const flat = groups.flatMap((g) => g.results);
  const matches = flat.filter((r) => r.kind !== "shop").length;
  const activeIndex = Math.min(active, flat.length - 1);

  const open = (result: Result) => {
    onClose();
    navigate(resultHref(result));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (Math.min(i, flat.length - 1) + step + flat.length) % flat.length);
    } else if (event.key === "Enter" && flat[activeIndex]) {
      event.preventDefault();
      open(flat[activeIndex]);
    }
  };

  const optionId = (index: number) => `search-option-${index}`;
  let running = -1;

  const renderResult = (result: Result): ReactNode => {
    switch (result.kind) {
      case "product": {
        const [min, max] = priceRange(result.product);
        return (
          <>
            <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-sand">
              <Picture src={finishImages(result.product)[0]} alt="" sizes="48px" imgClassName="h-full w-full object-contain p-1 mix-blend-darken" className="block size-full" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">
                <Highlight text={result.product.shortName} query={trimmed} />
              </span>
              <span className="block truncate text-xs text-muted-2">{CATEGORY_LABELS[result.product.category]}</span>
            </span>
            <span className="shrink-0 text-sm">{min === max ? formatPrice(min) : `From ${formatPrice(min)}`}</span>
          </>
        );
      }
      case "guide":
        return (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sand text-xl text-forest">
              <PiBookOpen aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">
                <Highlight text={result.guide.title} query={trimmed} />
              </span>
              <span className="block truncate text-xs text-muted-2">
                {result.guide.totalTime} · {result.guide.difficulty}
              </span>
            </span>
          </>
        );
      case "page":
        return (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sand text-xl text-forest">
              <PiFileText aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">
                <Highlight text={result.page.title} query={trimmed} />
              </span>
              <span className="block truncate text-xs text-muted-2">{result.page.description}</span>
            </span>
          </>
        );
      case "shop":
        return (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-xl text-card">
              <PiMagnifyingGlass aria-hidden />
            </span>
            <span className="min-w-0 flex-1 font-medium">Search the shop for &ldquo;{result.query}&rdquo;</span>
            <PiArrowRight aria-hidden className="shrink-0" />
          </>
        );
    }
  };

  return (
    <>
      <div className="flex shrink-0 items-center gap-3 border-b-2 border-line px-5 transition-colors focus-within:border-clay-deep">
        <PiMagnifyingGlass aria-hidden className="shrink-0 text-xl text-muted-2" />
        <label htmlFor="site-search" className="sr-only">
          Search products, guides and pages
        </label>
        <input
          id="site-search"
          // The dialog exists to type into, so the field takes focus as soon as it loads.
          autoFocus
          type="text"
          role="combobox"
          aria-expanded={flat.length > 0}
          aria-controls="search-results"
          aria-activedescendant={flat.length ? optionId(activeIndex) : undefined}
          aria-autocomplete="list"
          placeholder="Search presses, guides…"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-16 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-2"
        />
        <IconButton label="Close search" onClick={onClose} className="-mr-2.5">
          <PiX aria-hidden />
        </IconButton>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3" data-lenis-prevent>
        <p className="sr-only" aria-live="polite">
          {trimmed ? `${matches} ${matches === 1 ? "result" : "results"} for ${trimmed}` : ""}
        </p>
        <div id="search-results" role="listbox" aria-label="Search results">
          {groups.map((group) => (
            <div key={group.label || "shop"} role="group" aria-label={group.label || "Shop search"} className="py-1">
              {group.label && <p className="eyebrow px-3 pb-1 pt-2 text-[0.625rem] text-muted-2">{group.label}</p>}
              {group.results.map((result) => {
                running += 1;
                const index = running;
                const isActive = index === activeIndex;
                return (
                  <div
                    key={resultHref(result)}
                    id={optionId(index)}
                    role="option"
                    aria-selected={isActive}
                    onMouseMove={() => setActive(index)}
                    onClick={() => open(result)}
                    className={cn("flex min-h-14 cursor-pointer items-center gap-3 rounded-xl px-3 py-1.5 transition-colors", isActive && "bg-sand")}
                  >
                    {renderResult(result)}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        {trimmed && matches === 0 && (
          <p className="px-3 pb-2 pt-1 text-sm text-muted">
            No direct matches. Try &ldquo;press&rdquo;, &ldquo;cold brew&rdquo; or &ldquo;trail&rdquo;.
          </p>
        )}
      </div>

      <div className="hidden shrink-0 items-center gap-4 border-t border-line px-5 py-3 text-xs text-muted-2 sm:flex">
        <span>
          <kbd className="rounded border border-line px-1">↑</kbd> <kbd className="rounded border border-line px-1">↓</kbd> to move
        </span>
        <span className="inline-flex items-center gap-1">
          <PiArrowElbowDownLeft aria-hidden /> to open
        </span>
        <span>
          <kbd className="rounded border border-line px-1">esc</kbd> to close
        </span>
      </div>
    </>
  );
}
