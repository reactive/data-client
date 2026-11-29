'use client';

import {
  EndpointInterface,
  Schema,
  FetchFunction,
  EndpointData,
  EndpointDataNullable,
} from '@data-client/core';

import useSubscription from './useSubscription.js';
import useSuspense from './useSuspense.js';

/**
 * Ensure an endpoint is available. Keeps it fresh once it is.
 *
 * useSuspense() + useSubscription()
 * @see https://dataclient.io/docs/api/useLive
 * @throws {Promise} If data is not yet available.
 * @throws {NetworkError} If fetch fails.
 */
export default function useLive<
  E extends EndpointInterface<
    FetchFunction,
    Schema | undefined,
    undefined | false
  >,
>(endpoint: E, ...args: readonly [...Parameters<E>]): EndpointData<E>;

export default function useLive<
  E extends EndpointInterface<
    FetchFunction,
    Schema | undefined,
    undefined | false
  >,
>(
  endpoint: E,
  ...args: readonly [...Parameters<E>] | readonly [null]
): EndpointDataNullable<E>;

export default function useLive<
  E extends EndpointInterface<
    FetchFunction,
    Schema | undefined,
    undefined | false
  >,
>(
  endpoint: E,
  ...args: readonly [...Parameters<E>] | readonly [null]
): unknown {
  useSubscription(endpoint, ...args);
  return useSuspense(endpoint, ...args);
}
