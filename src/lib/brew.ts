import type { BrewMethod, BrewPhase, Strength, Units } from "../types";

export const ML_PER_CUP = 240;
export const MIN_CUPS = 1;
export const MAX_CUPS = 8;
const G_PER_OZ = 28.3495;
const ML_PER_FLOZ = 29.5735;

export interface MethodInfo {
  label: string;
  /** Grams of water per gram of coffee at "balanced" strength. */
  ratio: number;
  grind: string;
  grindHint: string;
  water: string;
  time: string;
}

export const METHODS: Record<BrewMethod, MethodInfo> = {
  "french-press": { label: "French press", ratio: 15, grind: "Coarse", grindHint: "Like sea salt", water: "200°F / 93°C", time: "4 min" },
  "pour-over": { label: "Pour over", ratio: 16, grind: "Medium-fine", grindHint: "Like table salt", water: "205°F / 96°C", time: "3½ min" },
  "cold-brew": { label: "Cold brew", ratio: 8, grind: "Extra-coarse", grindHint: "Like rough breadcrumbs", water: "Cold, filtered", time: "12 to 18 h" },
};

export const METHOD_IDS = Object.keys(METHODS) as BrewMethod[];

export const STRENGTHS: { id: Strength; label: string; offset: number }[] = [
  { id: "mild", label: "Mild", offset: 2 },
  { id: "balanced", label: "Balanced", offset: 0 },
  { id: "bold", label: "Bold", offset: -2 },
];

export interface Recipe {
  ratio: number;
  waterMl: number;
  coffeeG: number;
}

/** Mild adds 2 to the ratio (more water per gram), bold takes 2 away. */
export function calculate(method: BrewMethod, cups: number, strength: Strength): Recipe {
  const offset = STRENGTHS.find((s) => s.id === strength)?.offset ?? 0;
  const ratio = METHODS[method].ratio + offset;
  const waterMl = cups * ML_PER_CUP;
  return { ratio, waterMl, coffeeG: waterMl / ratio };
}

export function formatWeight(grams: number, units: Units): string {
  return units === "metric" ? `${Math.round(grams)} g` : `${(grams / G_PER_OZ).toFixed(1)} oz`;
}

export function formatVolume(ml: number, units: Units): string {
  return units === "metric" ? `${Math.round(ml)} ml` : `${(ml / ML_PER_FLOZ).toFixed(1)} fl oz`;
}

/** Numeric value + unit suffix, for the tweened output cards. */
export function weightParts(grams: number, units: Units): { value: number; unit: string; decimals: number } {
  return units === "metric" ? { value: grams, unit: "g", decimals: 0 } : { value: grams / G_PER_OZ, unit: "oz", decimals: 1 };
}

export function volumeParts(ml: number, units: Units): { value: number; unit: string; decimals: number } {
  return units === "metric" ? { value: ml, unit: "ml", decimals: 0 } : { value: ml / ML_PER_FLOZ, unit: "fl oz", decimals: 1 };
}

/** Timed phases for the guided timer. Cold brew has none (it steeps for hours). */
export function brewPhases(method: BrewMethod, recipe: Recipe, units: Units): BrewPhase[] {
  const bloom = formatVolume(recipe.coffeeG * 2, units);
  const all = formatVolume(recipe.waterMl, units);
  const half = formatVolume(recipe.waterMl / 2, units);
  const coffee = formatWeight(recipe.coffeeG, units);

  switch (method) {
    case "french-press":
      return [
        { id: "bloom", label: "Bloom", seconds: 30, instruction: `Add ${coffee} of coarse coffee, pour ${bloom} of water and stir gently.` },
        { id: "steep", label: "Steep", seconds: 210, instruction: `Top up to ${all}. Set the lid on with the filter resting just above the coffee.` },
        { id: "plunge", label: "Plunge", seconds: 20, instruction: "Press slowly and evenly, then pour. The filter stops extraction, so it won't turn bitter." },
      ];
    case "pour-over":
      return [
        { id: "bloom", label: "Bloom", seconds: 45, instruction: `Pour ${bloom} in slow spirals over ${coffee} of coffee and let it bloom.` },
        { id: "first", label: "First pour", seconds: 45, instruction: `Pour in slow circles from the center out, up to ${half}.` },
        { id: "second", label: "Second pour", seconds: 45, instruction: `Keep the same slow spiral up to ${all}. Avoid the filter walls.` },
        { id: "drawdown", label: "Drawdown", seconds: 60, instruction: "Let it drain through. A flat, even bed means an even extraction." },
      ];
    default:
      return [];
  }
}
