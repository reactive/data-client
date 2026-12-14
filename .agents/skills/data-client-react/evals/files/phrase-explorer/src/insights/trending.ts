import type { Controller } from '@data-client/react';

import type { CorpusCounts } from '@/api/corpus';
import { sharesFrom } from '@/phrase/shares';
import { getCounts } from '@/resources/corpus';

/** The words people most often add after any of `prefixes`, from corpus answers already loaded. */
export function trendingWords(
  ctrl: Controller,
  region: string,
  prefixes: readonly string[],
) {
  const state = ctrl.getState();
  const tally: Record<string, number> = {};
  for (const prefix of prefixes) {
    const counted = ctrl.getResponse(getCounts, { region, prefix }, state)
      .data as CorpusCounts | undefined;
    const shares = counted && sharesFrom(counted.counts, counted.total);
    if (!shares) continue;
    for (const [word, share] of Object.entries(shares))
      tally[word] = (tally[word] ?? 0) + share;
  }
  return Object.entries(tally)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([word]) => word);
}
