import type { Denormalize, DenormalizeNullable, Normalize } from './normal.js';

/** Get the Params type for a given Shape */
export type EndpointParam<E> =
  E extends (first: infer A, ...rest: any) => any ? A
  : E extends { key: (first: infer A, ...rest: any) => any } ? A
  : never;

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

export type { PartialArray } from './tupleTypes.js';

// workaround for https://github.com/microsoft/TypeScript/issues/29919
export type PartialParameters<T extends (...args: any[]) => any> =
  T extends (...args: infer P) => any ? Partial<P> : never;

export type EndpointToFunction<E extends (...args: any) => Promise<any>> = (
  this: E,
  ...args: Parameters<E>
) => ReturnType<E>;
