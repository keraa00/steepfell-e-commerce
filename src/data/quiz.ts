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
        scores: { "summit-press": 2, "ridge-press": 2, "meadow-pour-over-kit": 2, "lookout-glass-press": 1, "cold-brew-kit": 1 },
        because: "You brew mostly at home, where a full-size carafe makes sense.",
      },
      {
        id: "desk",
        label: "Office or café desk",
        scores: { "commuter-press": 2, "meadow-pour-over-kit": 1, "ridge-press": 1 },
        because: "It suits a desk-and-commute routine.",
      },
      {
        id: "trail",
        label: "On the trail",
        scores: { "ultralight-trail-press": 3, "commuter-press": 1 },
        because: "It's light enough to live in your pack.",
      },
      {
        id: "car",
        label: "Car or commute",
        scores: { "commuter-press": 3, "ultralight-trail-press": 1 },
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
        scores: { "commuter-press": 2, "ultralight-trail-press": 2, "meadow-pour-over-kit": 1 },
        because: "It brews a single serving without waste.",
      },
      {
        id: "two",
        label: "2 to 3 cups",
        scores: { "ridge-press": 2, "meadow-pour-over-kit": 2, "lookout-glass-press": 1, "summit-press": 1 },
        because: "It brews 2 to 3 cups in one go.",
      },
      {
        id: "four",
        label: "4 or more",
        scores: { "summit-press": 3, "cold-brew-kit": 2 },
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
        scores: { "summit-press": 2, "ridge-press": 2, "lookout-glass-press": 2, "commuter-press": 1, "ultralight-trail-press": 1 },
        because: "You like body, and a grit-free press delivers it.",
      },
      {
        id: "bright",
        label: "Clean and bright",
        scores: { "meadow-pour-over-kit": 3 },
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
        scores: { "summit-press": 1, "ridge-press": 1, "lookout-glass-press": 1, "meadow-pour-over-kit": 1, "cold-brew-kit": 1 },
        because: "It's made for the kitchen counter.",
      },
      {
        id: "both",
        label: "A bit of both",
        scores: { "commuter-press": 1, "ultralight-trail-press": 1, "ridge-press": 1 },
        because: "It moves easily between home and away.",
      },
      {
        id: "away",
        label: "Mostly on the go",
        scores: { "ultralight-trail-press": 2, "commuter-press": 2 },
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
        scores: { "ultralight-trail-press": 2, "commuter-press": 2 },
        because: "It comes in under $50.",
      },
      {
        id: "50-100",
        label: "$50 to $100",
        scores: { "ridge-press": 2, "cold-brew-kit": 2, "meadow-pour-over-kit": 1, "lookout-glass-press": 1 },
        because: "It sits in your $50 to $100 range.",
      },
      {
        id: "100-plus",
        label: "$100 and up",
        scores: { "summit-press": 3 },
        because: "It's the one worth splurging on.",
      },
    ],
  },
];
