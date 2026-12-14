export default async function run(
  _model: string,
  history: readonly string[],
): Promise<Record<string, number>> {
  // Stand-in for the on-device model.
  return history.length % 2 ?
      { the: 0.5, a: 0.3, and: 0.2 }
    : { is: 0.6, was: 0.4 };
}
