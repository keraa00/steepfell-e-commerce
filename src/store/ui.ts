import { create } from "zustand";

type Panel = "cart" | "search" | "menu" | null;

export interface FlyPayload {
  id: number;
  src: string;
  rect: { x: number; y: number; width: number; height: number };
}

interface UiState {
  /** Only one full-screen panel is open at a time. */
  panel: Panel;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
  /** Bumped on every add-to-cart so the header badge can bounce. */
  cartPulse: number;
  pulseCart: () => void;
  /** Product image currently flying to the cart icon. */
  fly: FlyPayload | null;
  startFly: (payload: Omit<FlyPayload, "id">) => void;
  endFly: () => void;
}

export const useUi = create<UiState>()((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
  cartPulse: 0,
  pulseCart: () => set((state) => ({ cartPulse: state.cartPulse + 1 })),
  fly: null,
  startFly: (payload) => set({ fly: { ...payload, id: Date.now() } }),
  endFly: () => set({ fly: null }),
}));
