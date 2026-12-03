import type { QuizQuestion } from "../types";

/**
 * "Find your brewer" quiz. Each option adds points to products; the highest
 * in-stock total wins. `because` lines explain the match on the result screen.
 */
export const quizQuestions: QuizQuestion[] = [
  {
    id: "where",
    prompt: "Where do you brew most?",
    options: [
      {
        id: "home",
        label: "Home kitchen",
        scores: { "p7-french-press": 2, "p6-french-press": 2, "bloom-pour-over-kit": 2, "p5-french-press": 1, "cold-brew-kit": 1 },
        because: "You brew mostly at home, where a full-size carafe makes sense.",
      },
      {
        id: "desk",
        label: "Office or café desk",
        scores: { "travel-press": 2, "bloom-pour-over-kit": 1, "p6-french-press": 1 },
        because: "It suits a desk-and-commute routine.",
      },
      {
        id: "trail",
        label: "On the trail",
        scores: { "p0-ultralight": 3, "travel-press": 1 },
        because: "It's light enough to live in your pack.",
      },
      {
        id: "car",
        label: "Car or commute",
        scores: { "travel-press": 3, "p0-ultralight": 1 },
        because: "It fits a cup holder and keeps coffee hot on the move.",
      },
    ],
  },
  {
    id: "cups",
    prompt: "How many cups at a time?",
    options: [
      {
        id: "one",
        label: "Just me, 1 cup",
        scores: { "travel-press": 2, "p0-ultralight": 2, "bloom-pour-over-kit": 1 },
        because: "It brews a single serving without waste.",
      },
      {
        id: "two",
        label: "2 to 3 cups",
        scores: { "p6-french-press": 2, "bloom-pour-over-kit": 2, "p5-french-press": 1, "p7-french-press": 1 },
        because: "It brews 2 to 3 cups in one go.",
      },
      {
        id: "four",
        label: "4 or more",
        scores: { "p7-french-press": 3, "cold-brew-kit": 2 },
        because: "It comes in a 32 oz size for the whole table.",
      },
    ],
  },
  {
    id: "taste",
    prompt: "What do you love in a cup?",
    options: [
      {
        id: "rich",
        label: "Rich and full-bodied",
        scores: { "p7-french-press": 2, "p6-french-press": 2, "p5-french-press": 2, "travel-press": 1, "p0-ultralight": 1 },
        because: "You like body, and a grit-free press delivers it.",
      },
      {
        id: "bright",
        label: "Clean and bright",
        scores: { "bloom-pour-over-kit": 3 },
        because: "Pour over brings out bright, clean flavors.",
      },
      {
        id: "smooth",
        label: "Smooth and cold",
        scores: { "cold-brew-kit": 3 },
        because: "Cold brew is smooth and low in acidity.",
      },
    ],
  },
  {
    id: "lifestyle",
    prompt: "At home, or on the go?",
    options: [
      {
        id: "home",
        label: "Mostly at home",
        scores: { "p7-french-press": 1, "p6-french-press": 1, "p5-french-press": 1, "bloom-pour-over-kit": 1, "cold-brew-kit": 1 },
        because: "It's made for the kitchen counter.",
      },
      {
        id: "both",
        label: "A bit of both",
        scores: { "travel-press": 1, "p0-ultralight": 1, "p6-french-press": 1 },
        because: "It moves easily between home and away.",
      },
      {
        id: "away",
        label: "Mostly on the go",
        scores: { "p0-ultralight": 2, "travel-press": 2 },
        because: "It's built to travel.",
      },
    ],
  },
  {
    id: "budget",
    prompt: "What's your budget?",
    options: [
      {
        id: "under-50",
        label: "Under $50",
        scores: { "p0-ultralight": 2, "travel-press": 2 },
        because: "It comes in under $50.",
      },
      {
        id: "50-100",
        label: "$50 to $100",
        scores: { "p6-french-press": 2, "cold-brew-kit": 2, "bloom-pour-over-kit": 1, "p5-french-press": 1 },
        because: "It sits in your $50 to $100 range.",
      },
      {
        id: "100-plus",
        label: "$100 and up",
        scores: { "p7-french-press": 3 },
        because: "It's the one worth splurging on.",
      },
    ],
  },
];
