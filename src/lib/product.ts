import type { Finish, Picture, Product } from "../types";

export function getFinish(product: Product, finishName?: string): Finish {
  return product.finishes.find((f) => f.name === finishName) ?? product.finishes[0];
}

/** Photos for a finish; falls back to the default finish when this one has no photo yet. */
export function finishImages(product: Product, finishName?: string): Picture[] {
  const finish = getFinish(product, finishName);
  return finish.images.length > 0 ? finish.images : product.finishes[0].images;
}

/** True when the finish has its own photo (so the UI can tint instead of claiming a photo). */
export function finishHasPhoto(product: Product, finishName?: string): boolean {
  return getFinish(product, finishName).images.length > 0;
}

export function priceFor(product: Product, sizeLabel?: string): { price: number; compareAt?: number } {
  const size = product.sizes?.find((s) => s.label === sizeLabel);
  if (size) return { price: size.price, compareAt: size.compareAt };
  return { price: product.price, compareAt: product.compareAt };
}

/** Lowest and highest price across sizes, for "from" labels. */
export function priceRange(product: Product): [number, number] {
  if (!product.sizes?.length) return [product.price, product.price];
  const prices = product.sizes.map((s) => s.price);
  return [Math.min(...prices), Math.max(...prices)];
}

export function lineKey(productId: string, finish: string, size?: string): string {
  return [productId, finish, size ?? ""].join(":");
}
