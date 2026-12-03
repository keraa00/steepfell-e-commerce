import { create } from "zustand";

type Panel = "cart" | "search" | "menu" | null;

interface UiState {
  /** Only one full-screen panel is open at a time. */
  panel: Panel;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
  /** Bumped on every add-to-cart so the header badge can bounce. */
  cartPulse: number;
  pulseCart: () => void;
}

export const useUi = create<UiState>()((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
  cartPulse: 0,
  pulseCart: () => set((state) => ({ cartPulse: state.cartPulse + 1 })),
}));
