import type { EndpointInterface, ResultEntry } from '@data-client/normalizr';

export type { ResultEntry } from '@data-client/normalizr';

export type EndpointUpdateFunction<
  Source extends EndpointInterface,
  Updaters extends Record<string, any> = Record<string, any>,
> = (
  source: ResultEntry<Source>,
  // this is hopeless because typescript doesn't think it should be contravariant
  ...args: any
) => {
  [K in keyof Updaters]: (result: Updaters[K]) => Updaters[K];
};
