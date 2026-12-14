/** The corpus API answers one request every this many ms per token, and refuses the rest. */
export const MIN_GAP_MS = 2500;

/** How many phrases continue with each next word, and how many phrases start with the prefix. */
export interface CorpusCounts {
  readonly counts: Readonly<Record<string, number>>;
  readonly total: number;
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * The corpus API, one request at a time however many ask at once: each request waits for the
 * one before it and starts at least `MIN_GAP_MS` after it was sent.
 *
 * ```ts
 * const ask = pacedCorpus();
 * const { counts, total } = await ask('us', 'the quick', token);
 * ```
 */
export function pacedCorpus(send: typeof fetch = fetch) {
  let last: Promise<unknown> = Promise.resolve();
  let nextSlot = 0;
  return (
    region: string,
    prefix: string,
    token: string,
  ): Promise<CorpusCounts> => {
    const run = last.then(async () => {
      await sleep(nextSlot - Date.now());
      nextSlot = Date.now() + MIN_GAP_MS;
      const url = `https://corpus.example.com/v1/next?region=${region}&prefix=${encodeURIComponent(prefix)}`;
      const response = await send(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error(`Corpus answered ${response.status}`);
      return (await response.json()) as CorpusCounts;
    });
    last = run.catch(() => undefined);
    return run;
  };
}
