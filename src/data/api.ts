import { isStaticTakeover } from "../lib/first-load";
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

/**
 * An already-fulfilled promise that React's `use()` reads synchronously (it checks
 * `status`/`value`), for when the data is already on screen as static HTML.
 */
function fulfilled<T>(value: T): Promise<T> {
  return Object.assign(Promise.resolve(value), { status: "fulfilled", value });
}

export function fetchProducts(): Promise<Product[]> {
  productsPromise ??= isStaticTakeover() ? fulfilled(products) : delay(300).then(() => products);
  return productsPromise;
}

export function fetchGuides(): Promise<Guide[]> {
  guidesPromise ??= isStaticTakeover() ? fulfilled(guides) : delay(300).then(() => guides);
  return guidesPromise;
}
