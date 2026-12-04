/**
 * Small fuzzy matcher: every query character must appear in order. Consecutive
 * runs, word starts and prefix matches score higher. Returns null for no match.
 */
export function fuzzyScore(query: string, text: string): number | null {
  const q = query.toLowerCase().replace(/\s+/g, " ").trim();
  const t = text.toLowerCase();
  if (!q) return 0;

  // Whole-substring matches always beat scattered ones.
  const direct = t.indexOf(q);
  if (direct !== -1) return 1000 - direct + (direct === 0 || t[direct - 1] === " " ? 200 : 0);

  let score = 0;
  let ti = 0;
  let streak = 0;
  for (const ch of q) {
    if (ch === " ") continue;
    const found = t.indexOf(ch, ti);
    if (found === -1) return null;
    const wordStart = found === 0 || /[\s\-&,]/.test(t[found - 1]);
    streak = found === ti ? streak + 1 : 0;
    score += 10 + streak * 6 + (wordStart ? 12 : 0) - Math.min(found - ti, 10);
    ti = found + 1;
  }
  return score;
}

export interface Searchable<T> {
  item: T;
  /** Primary text (weighted highest), e.g. a product name. */
  title: string;
  /** Extra text that can match (keywords, summary). */
  extra: string;
}

export function fuzzySearch<T>(query: string, entries: Searchable<T>[], limit = 6): T[] {
  if (!query.trim()) return [];
  return entries
    .map((entry) => {
      const titleScore = fuzzyScore(query, entry.title);
      // Extra text only counts for whole-word-ish matches, to avoid noisy hits.
      const extraIndex = entry.extra.toLowerCase().indexOf(query.toLowerCase().trim());
      const extraScore = extraIndex === -1 ? null : 400 - Math.min(extraIndex, 300);
      const score = Math.max(titleScore === null ? -1 : titleScore * 1.5, extraScore ?? -1);
      return { entry, score };
    })
    .filter((r) => r.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.entry.item);
}

/** Splits text around the first case-insensitive occurrence of `query` for highlighting. */
export function highlightParts(text: string, query: string): [string, string, string] | null {
  const q = query.trim();
  if (!q) return null;
  const index = text.toLowerCase().indexOf(q.toLowerCase());
  if (index === -1) return null;
  return [text.slice(0, index), text.slice(index, index + q.length), text.slice(index + q.length)];
}
