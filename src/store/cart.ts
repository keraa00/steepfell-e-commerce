import { create } from "zustand";
import { persist } from "zustand/middleware";
import { productById } from "../data/products";
import { lineKey, priceFor } from "../lib/product";
import type { CartLine } from "../types";

export const MAX_QTY = 10;

interface AddInput {
  productId: string;
  finish: string;
  size?: string;
  qty?: number;
}

interface CartState {
  lines: CartLine[];
  add: (input: AddInput) => void;
  setQty: (key: string, qty: number) => void;
  /** Removes a line and returns it with its index so the caller can offer undo. */
  remove: (key: string) => { line: CartLine; index: number } | undefined;
  restore: (line: CartLine, index: number) => void;
  clear: () => void;
}

const clampQty = (qty: number) => Math.min(MAX_QTY, Math.max(1, Math.round(qty)));

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],

      add: ({ productId, finish, size, qty = 1 }) => {
        const key = lineKey(productId, finish, size);
        set((state) => {
          const existing = state.lines.find((l) => l.key === key);
          if (existing) {
            return {
              lines: state.lines.map((l) => (l.key === key ? { ...l, qty: clampQty(l.qty + qty) } : l)),
            };
          }
          return { lines: [...state.lines, { key, productId, finish, size, qty: clampQty(qty) }] };
        });
      },

      setQty: (key, qty) => {
        set((state) => ({
          lines: state.lines.map((l) => (l.key === key ? { ...l, qty: clampQty(qty) } : l)),
        }));
      },

      remove: (key) => {
        const lines = get().lines;
        const index = lines.findIndex((l) => l.key === key);
        if (index === -1) return undefined;
        const line = lines[index];
        set({ lines: lines.filter((l) => l.key !== key) });
        return { line, index };
      },

      restore: (line, index) => {
        set((state) => {
          if (state.lines.some((l) => l.key === line.key)) return state;
          const lines = [...state.lines];
          lines.splice(Math.min(index, lines.length), 0, line);
          return { lines };
        });
      },

      clear: () => set({ lines: [] }),
    }),
    {
      name: "steepfell-cart",
      version: 1,
      partialize: (state) => ({ lines: state.lines }),
      // Drop lines whose product no longer exists in the catalog.
      merge: (persisted, current) => {
        const lines = ((persisted as Partial<CartState> | undefined)?.lines ?? []).filter((l) =>
          productById.has(l.productId),
        );
        return { ...current, lines };
      },
    },
  ),
);

export function selectCount(state: CartState): number {
  return state.lines.reduce((sum, l) => sum + l.qty, 0);
}

export function selectSubtotal(state: CartState): number {
  return state.lines.reduce((sum, l) => {
    const product = productById.get(l.productId);
    if (!product) return sum;
    return sum + priceFor(product, l.size).price * l.qty;
  }, 0);
}
