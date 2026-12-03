import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { QuizResult } from "../types";

interface QuizState {
  result: QuizResult | null;
  setResult: (result: QuizResult) => void;
  reset: () => void;
}

export const useQuiz = create<QuizState>()(
  persist(
    (set) => ({
      result: null,
      setResult: (result) => set({ result }),
      reset: () => set({ result: null }),
    }),
    { name: "steepfell-quiz", version: 1 },
  ),
);
