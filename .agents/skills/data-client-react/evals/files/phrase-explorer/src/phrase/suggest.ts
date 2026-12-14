/** A next word the list offers; `share` is how often people add it, when known. */
export interface Row {
  readonly word: string;
  readonly share?: number;
}

const BUNDLED: Record<string, Record<string, number>> = {
  '': { the: 0.2, i: 0.15, a: 0.1 },
  the: { quick: 0.05, best: 0.04 },
};

const EDITOR_PICKS = ['and', 'is', 'of'];

/** The rows for `phrase`: bundled common words with shares, then the editor's picks without. */
export function suggestRows(phrase: readonly string[]): Row[] {
  const known = BUNDLED[phrase.join(' ')] ?? {};
  const rows: Row[] = Object.entries(known).map(([word, share]) => ({
    word,
    share,
  }));
  for (const word of EDITOR_PICKS) if (!(word in known)) rows.push({ word });
  return rows;
}
