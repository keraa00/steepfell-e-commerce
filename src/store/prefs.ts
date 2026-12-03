import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BrewMethod, Strength, Units } from "../types";

export interface CalculatorPrefs {
  method: BrewMethod;
  cups: number;
  strength: Strength;
  units: Units;
}

interface PrefsState {
  calculator: CalculatorPrefs;
  chime: boolean;
  setCalculator: (patch: Partial<CalculatorPrefs>) => void;
  setChime: (on: boolean) => void;
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      calculator: { method: "french-press", cups: 2, strength: "balanced", units: "metric" },
      chime: true,
      setCalculator: (patch) => set((state) => ({ calculator: { ...state.calculator, ...patch } })),
      setChime: (chime) => set({ chime }),
    }),
    { name: "steepfell-prefs", version: 1 },
  ),
);
