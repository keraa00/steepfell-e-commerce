import { productById, products } from "../data/products";
import { quizQuestions } from "../data/quiz";
import type { Product, QuizResult } from "../types";

export interface QuizOutcome {
  winner: Product;
  runnerUp?: Product;
  reasons: string[];
}

/** Sums option scores; the highest in-stock product wins, ties go to catalog order. */
export function scoreQuiz(answers: Record<string, string>): QuizOutcome {
  const totals = new Map<string, number>();
  for (const question of quizQuestions) {
    const option = question.options.find((o) => o.id === answers[question.id]);
    if (!option) continue;
    for (const [id, points] of Object.entries(option.scores)) totals.set(id, (totals.get(id) ?? 0) + (points ?? 0));
  }

  const ranked = products
    .filter((p) => p.inStock && totals.has(p.id))
    .sort((a, b) => (totals.get(b.id) ?? 0) - (totals.get(a.id) ?? 0));
  const winner = ranked[0] ?? productById.get("summit-press")!;

  const reasons = quizQuestions
    .map((question) => question.options.find((o) => o.id === answers[question.id]))
    .filter((option) => option && (option.scores[winner.id] ?? 0) > 0)
    .map((option) => option!.because)
    .slice(0, 3);

  return { winner, runnerUp: ranked[1], reasons };
}

export function toResult(answers: Record<string, string>): QuizResult {
  const { winner, reasons } = scoreQuiz(answers);
  return { productId: winner.id, answers, reasons, takenAt: Date.now() };
}
