import { productById } from "../data/products";
import type { CartLine, Category, Product } from "../types";
import { priceRange } from "./product";

export const CATEGORY_LABELS: Record<Category, string> = {
  "french-press": "French press",
  "pour-over": "Pour over",
  "cold-brew": "Cold brew",
  accessories: "Accessories",
};

export const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];

/** Finishes grouped into color families for the shop filter. */
export const FINISH_FAMILIES = [
  { id: "stainless", label: "Stainless", hex: "#CACCCE", names: ["Brushed Stainless", "Stainless & Glass", "Glass & Steel"] },
  { id: "black", label: "Black", hex: "#221F20", names: ["Matte Black"] },
  { id: "graphite", label: "Graphite", hex: "#676B6D", names: ["Graphite"] },
  { id: "forest", label: "Forest", hex: "#285C4D", names: ["Forest"] },
  { id: "midnight", label: "Midnight", hex: "#02205C", names: ["Midnight"] },
  { id: "amber", label: "Amber", hex: "#8A5A2B", names: ["Amber & Steel"] },
  { id: "white", label: "White", hex: "#F4F1EA", names: ["Natural White"] },
] as const;

export type FinishFamilyId = (typeof FINISH_FAMILIES)[number]["id"];

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
] as const;

export type SortId = (typeof SORTS)[number]["id"];

export const PRICE_MIN = 0;
export const PRICE_MAX = 150;
export const PRICE_STEP = 5;

export interface Filters {
  categories: Category[];
  finishes: FinishFamilyId[];
  min: number;
  max: number;
  inStock: boolean;
  sort: SortId;
  q: string;
}

export const DEFAULT_FILTERS: Filters = {
  categories: [],
  finishes: [],
  min: PRICE_MIN,
  max: PRICE_MAX,
  inStock: false,
  sort: "featured",
  q: "",
};

const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

const clamp = (value: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, value));

/** Reads filters from the URL, ignoring anything invalid. */
export function parseFilters(params: URLSearchParams): Filters {
  const min = Number(params.get("min"));
  const max = Number(params.get("max"));
  const sort = params.get("sort");
  const safeMin = Number.isFinite(min) && params.has("min") ? clamp(min, PRICE_MIN, PRICE_MAX) : PRICE_MIN;
  const safeMax = Number.isFinite(max) && params.has("max") ? clamp(max, PRICE_MIN, PRICE_MAX) : PRICE_MAX;
  return {
    categories: list(params.get("category")).filter((c): c is Category => c in CATEGORY_LABELS),
    finishes: list(params.get("finish")).filter((f): f is FinishFamilyId => FINISH_FAMILIES.some((fam) => fam.id === f)),
    min: Math.min(safeMin, safeMax),
    max: Math.max(safeMin, safeMax),
    inStock: params.get("stock") === "1",
    sort: SORTS.some((s) => s.id === sort) ? (sort as SortId) : "featured",
    q: params.get("q")?.trim() ?? "",
  };
}

/** Writes filters to URL params, leaving out defaults so URLs stay short. */
export function filtersToParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.categories.length) params.set("category", filters.categories.join(","));
  if (filters.finishes.length) params.set("finish", filters.finishes.join(","));
  if (filters.min !== PRICE_MIN) params.set("min", String(filters.min));
  if (filters.max !== PRICE_MAX) params.set("max", String(filters.max));
  if (filters.inStock) params.set("stock", "1");
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  return params;
}

export function activeFilterCount(filters: Filters): number {
  return (
    filters.categories.length +
    filters.finishes.length +
    (filters.min !== PRICE_MIN || filters.max !== PRICE_MAX ? 1 : 0) +
    (filters.inStock ? 1 : 0) +
    (filters.q ? 1 : 0)
  );
}

function familyNames(ids: readonly FinishFamilyId[]): string[] {
  return FINISH_FAMILIES.filter((f) => ids.includes(f.id)).flatMap((f) => [...f.names]);
}

/** The first finish of a product that matches the selected color families, if any. */
export function matchingFinish(product: Product, finishes: readonly FinishFamilyId[]): string | undefined {
  if (finishes.length === 0) return undefined;
  const names = familyNames(finishes);
  return product.finishes.find((f) => names.includes(f.name))?.name;
}

function matchesQuery(product: Product, q: string): boolean {
  if (!q) return true;
  const haystack = [product.name, product.tagline, CATEGORY_LABELS[product.category], ...product.keywords, ...product.finishes.map((f) => f.name)]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((token) => haystack.includes(token));
}

export function applyFilters(products: Product[], filters: Filters): Product[] {
  const names = familyNames(filters.finishes);
  const result = products.filter((product) => {
    if (filters.categories.length && !filters.categories.includes(product.category)) return false;
    if (names.length && !product.finishes.some((f) => names.includes(f.name))) return false;
    if (filters.inStock && !product.inStock) return false;
    const [lo, hi] = priceRange(product);
    if (hi < filters.min || lo > filters.max) return false;
    return matchesQuery(product, filters.q);
  });

  switch (filters.sort) {
    case "price-asc":
      return result.sort((a, b) => priceRange(a)[0] - priceRange(b)[0]);
    case "price-desc":
      return result.sort((a, b) => priceRange(b)[0] - priceRange(a)[0]);
    case "rating":
      return result.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    default:
      return result;
  }
}

/** Counts per category, ignoring the category filter itself. */
export function categoryCounts(products: Product[], filters: Filters): Record<Category, number> {
  const others = applyFilters(products, { ...filters, categories: [], sort: "featured" });
  return CATEGORIES.reduce(
    (acc, c) => ({ ...acc, [c]: others.filter((p) => p.category === c).length }),
    {} as Record<Category, number>,
  );
}

const FALLBACK_ADD_ONS = ["meadow-paper-filters", "cold-brew-kit", "commuter-press", "ultralight-trail-press"];

/** Products that pair with what's in the cart (in stock, not already in the cart). */
export function recommendFor(lines: CartLine[], limit = 4): Product[] {
  const inCart = new Set(lines.map((l) => l.productId));
  const ids = [...lines.flatMap((l) => productById.get(l.productId)?.related ?? []), ...FALLBACK_ADD_ONS];
  const seen = new Set<string>();
  const result: Product[] = [];
  for (const id of ids) {
    if (inCart.has(id) || seen.has(id)) continue;
    seen.add(id);
    const product = productById.get(id);
    if (product?.inStock) result.push(product);
    if (result.length === limit) break;
  }
  return result;
}
