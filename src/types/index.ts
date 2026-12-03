import type { Picture } from "./image";

export type { Picture };

export type BrewMethod = "french-press" | "pour-over" | "cold-brew";

export type Category = BrewMethod | "accessories";

export type Strength = "mild" | "balanced" | "bold";

export type Units = "metric" | "imperial";

export interface Finish {
  name: string;
  hex: string;
  /** Photos of this finish. Empty means "no photo yet"; the UI falls back to the first finish. */
  images: Picture[];
}

export interface Size {
  label: string;
  price: number;
  compareAt?: number;
}

export type BadgeTone = "clay" | "forest" | "ink";

export interface Badge {
  label: string;
  tone: BadgeTone;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Short name for tight spaces (cart lines, chips). */
  shortName: string;
  tagline: string;
  category: Category;
  method: BrewMethod;
  /** Price of the default size. */
  price: number;
  compareAt?: number;
  sizes?: Size[];
  rating: number;
  reviewCount: number;
  badge?: Badge;
  finishes: Finish[];
  /** Image shown on card hover. */
  hoverImage?: Picture;
  /** Extra lifestyle photos appended to the product gallery. */
  lifestyle: Picture[];
  description: string;
  details: string[];
  specs: Spec[];
  inStock: boolean;
  /** Slugs of products that pair well with this one. */
  related: string[];
  /** Words the search overlay should also match on. */
  keywords: string[];
}

export interface CartLine {
  /** `${productId}:${finish}:${size}` so the same product in two finishes is two lines. */
  key: string;
  productId: string;
  finish: string;
  size?: string;
  qty: number;
}

export interface BrewPhase {
  id: string;
  label: string;
  seconds: number;
  instruction: string;
}

export interface GuideStep {
  title: string;
  body: string;
  /** If set, the step has a timed phase. */
  seconds?: number;
}

export interface Guide {
  slug: string;
  title: string;
  method: BrewMethod;
  summary: string;
  totalTime: string;
  difficulty: "Easy" | "Medium";
  yieldText: string;
  image: Picture;
  imageAlt: string;
  gear: string[];
  steps: GuideStep[];
  /** Product slugs used in this guide. */
  products: string[];
}

export interface QuizOption {
  id: string;
  label: string;
  hint?: string;
  /** Points added to each product id when this option is chosen. */
  scores: Partial<Record<string, number>>;
  /** Shown on the result screen when this answer helped pick the winner. */
  because: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export interface QuizResult {
  productId: string;
  answers: Record<string, string>;
  reasons: string[];
  takenAt: number;
}

export interface NavLink {
  label: string;
  to: string;
}

/** Data attached to routes via `handle`. */
export interface RouteHandle {
  /** The header starts transparent and overlaps the top of the page. */
  transparentHeader?: boolean;
}
