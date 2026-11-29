import type { FetchFunction } from './types.js';
import type { Schema } from '../interface.js';
import type { Denormalize, DenormalizeNullable, Normalize } from '../types.js';

/** What the function's promise resolves to */
export type ResolveType<E extends (...args: any) => any> =
  ReturnType<E> extends Promise<infer R> ? R : never;

/** Data of an endpoint: what it resolves to with no schema, else its denormalized schema
 * @see https://dataclient.io/rest/api/Endpoint#endpointdata
 */
export type EndpointData<
  E extends ((...args: any) => any) & { readonly schema?: any },
> =
  E['schema'] extends undefined | null ? ResolveType<E>
  : Denormalize<E['schema']>;

/** EndpointData when it may be missing (null args, or not fetched yet)
 *
 * Endpoint objects that are not functions and have no schema are `any`
 * @see https://dataclient.io/rest/api/Endpoint#endpointdata
 */
export type EndpointDataNullable<E extends { readonly schema?: any }> =
  E['schema'] extends undefined | null ?
    E extends (...args: any) => any ?
      ResolveType<E> | undefined
    : any
  : DenormalizeNullable<E['schema']>;

/** The normalized form of an endpoint's data, as stored in the cache */
export type ResultEntry<
  E extends ((...args: any) => any) & { readonly schema?: any },
> =
  E['schema'] extends undefined | null ? ResolveType<E>
  : Normalize<E['schema']>;

/** Fallback to schema if fetch function isn't defined */
export type InferReturn<F extends FetchFunction, S extends Schema | undefined> =
  S extends undefined ? ReturnType<F>
  : ReturnType<F> extends unknown ? Promise<Denormalize<S>>
  : ReturnType<F>;
