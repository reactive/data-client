/** The local language model's guess at how often each word follows `history`; shares sum to 1. */
export async function estimateNext(
  model: string,
  history: readonly string[],
): Promise<Record<string, number>> {
  const { default: run } = await import(
    /* webpackChunkName: "model" */ './run'
  );
  return run(model, history);
}
