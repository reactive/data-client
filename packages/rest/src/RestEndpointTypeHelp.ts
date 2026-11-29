import type { FetchFunction, ResultEntry } from '@data-client/endpoint';

export type EndpointUpdateFunction<
  Source extends FetchFunction,
  Schema,
  Updaters extends Record<string, any> = Record<string, any>,
> = (
  source: ResultEntry<Source & { schema: Schema }>,
  ...args: Parameters<Source>
) => {
  [K in keyof Updaters]: (result: Updaters[K]) => Updaters[K];
};
