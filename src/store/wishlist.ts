import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  ids: string[];
  /** Returns true if the product was added, false if removed. */
  toggle: (productId: string) => boolean;
  remove: (productId: string) => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const has = get().ids.includes(productId);
        set({ ids: has ? get().ids.filter((id) => id !== productId) : [...get().ids, productId] });
        return !has;
      },
      remove: (productId) => set({ ids: get().ids.filter((id) => id !== productId) }),
    }),
    { name: "steepfell-wishlist", version: 1 },
  ),
);
