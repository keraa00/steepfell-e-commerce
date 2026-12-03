import { delay } from "../lib/format";
import type { Guide, Product } from "../types";
import { guides } from "./guides";
import { products } from "./products";

/**
 * Fake async "API" so pages can show skeletons. Promises are cached at module
 * level so React 19 `use()` gets a stable promise and the delay only happens once.
 */
let productsPromise: Promise<Product[]> | undefined;
let guidesPromise: Promise<Guide[]> | undefined;

export function fetchProducts(): Promise<Product[]> {
  productsPromise ??= delay(300).then(() => products);
  return productsPromise;
}

export function fetchGuides(): Promise<Guide[]> {
  guidesPromise ??= delay(300).then(() => guides);
  return guidesPromise;
}
