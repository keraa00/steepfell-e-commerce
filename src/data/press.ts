export interface PressQuote {
  id: string;
  publication: string;
  /** Tailwind classes that typeset the outlet's wordmark. */
  wordmarkClass: string;
  quote: string;
}

/**
 * Press quotes. Steepfell is a fictional brand, so every outlet here is fictional
 * too (each name was checked with an exact-match web search at the time of writing).
 * The original site's real publication logos remain unused in src/assets.
 */
export const pressQuotes: PressQuote[] = [
  {
    id: "crag-and-kettle",
    publication: "Crag & Kettle",
    wordmarkClass: "font-display text-[1.375rem] italic tracking-tight",
    quote: "A richly flavored, aromatic cup without the usual silt at the bottom. It's the press we packed for every trip this year.",
  },
  {
    id: "tarnside-review",
    publication: "Tarnside Review",
    wordmarkClass: "font-sans text-sm font-medium uppercase tracking-[0.32em]",
    quote: "Thoughtful design for a ritual people repeat every single day.",
  },
  {
    id: "larchmoor-quarterly",
    publication: "Larchmoor Quarterly",
    wordmarkClass: "font-display text-xl tracking-tight",
    quote: "The Summit Press keeps coffee hot through a slow Sunday and never turns it bitter.",
  },
  {
    id: "slow-morning-gazette",
    publication: "Slow Morning Gazette",
    wordmarkClass: "font-display text-lg italic",
    quote: "The kind of upgrade you notice from the very first cup.",
  },
  {
    id: "cairnline-dispatch",
    publication: "Cairnline Dispatch",
    wordmarkClass: "font-sans text-base font-medium tracking-[-0.01em]",
    quote: "A French press you can take camping without bringing the grit along.",
  },
];
