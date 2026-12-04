import { productById } from "../data/products";
import { useCart } from "../store/cart";
import type { CartLine } from "../types";
import { notify } from "./toast";

/** Removes a cart line and shows an Undo toast. Returns what was removed. */
export function removeLineWithUndo(key: string): { line: CartLine; index: number } | undefined {
  const removed = useCart.getState().remove(key);
  if (!removed) return undefined;
  const name = productById.get(removed.line.productId)?.shortName ?? "Item";
  notify.message(`Removed ${name} from your cart`, {
    action: { label: "Undo", onClick: () => useCart.getState().restore(removed.line, removed.index) },
  });
  return removed;
}
