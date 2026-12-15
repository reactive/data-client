/** Fewer phrases than this reaching a prefix make its counts too thin to trust. */
export const MIN_PHRASES = 100;

/** The local model used where counts are thin. */
export const ESTIMATE_MODEL = 'small-2026';

/** Each next word's share of the phrases that start with the prefix; undefined when too thin. */
export function sharesFrom(
  counts: Readonly<Record<string, number>>,
  total: number,
): Record<string, number> | undefined {
  if (total < MIN_PHRASES) return undefined;
  return Object.fromEntries(
    Object.entries(counts).map(([word, n]) => [word, n / total]),
  );
}
