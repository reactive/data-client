import type { FetchFunction, ResolveType } from '@data-client/endpoint';

import { PathArgs } from './pathTypes.js';
import { PartialRestGenerics, RestFetch } from './RestEndpoint.js';

export type OptionsToFunction<
  O extends PartialRestGenerics,
  E extends {
    body?: any;
    path?: string;
    searchParams?: any;
    method?: string;
  },
  F extends FetchFunction,
> =
  'path' extends keyof O ?
    RestFetch<
      PathOverrideParams<O, E>,
      OptionsToBodyArgument<
        'body' extends keyof O ? O : E,
        'method' extends keyof O ? O['method'] : E['method']
      >,
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >
  : 'body' extends keyof O ?
    RestFetch<
      'searchParams' extends keyof O ?
        O['searchParams'] & PathArgs<Exclude<E['path'], undefined>>
      : PathArgs<Exclude<E['path'], undefined>>,
      OptionsToBodyArgument<
        O,
        'method' extends keyof O ? O['method'] : E['method']
      >,
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >
  : 'searchParams' extends keyof O ?
    RestFetch<
      O['searchParams'] & PathArgs<Exclude<E['path'], undefined>>,
      OptionsToBodyArgument<
        E,
        'method' extends keyof O ? O['method'] : E['method']
      >,
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >
  : (
      this: ThisParameterType<F>,
      ...args: Parameters<F>
    ) => Promise<
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >;

/** Url params of `E.extend(O)` when `O` sets `path`
 *
 * Keep the conditional outermost: a top-level intersection makes TypeScript name this unexported
 * alias in users' declaration files (TS2883).
 */
export type PathOverrideParams<
  O extends { path?: string; searchParams?: any },
  E extends { searchParams?: any },
  P = PathArgs<Exclude<O['path'], undefined>>,
> =
  'searchParams' extends keyof O ?
    ([O['searchParams']] extends [undefined] ? unknown : O['searchParams']) & P
  : (
      | InheritedSearchParams<Exclude<E['searchParams'], undefined>, P>
      // The optional `searchParams` member hides whether `| undefined` was declared; callability shows it
      | (E extends () => any ? undefined : never)
    ) &
      P;

/** `S` without the members that the new path's own params, `P`, now type.
 *
 * Endpoints that never declared searchParams have `any`, or getList's default Record. Those become
 * `unknown` (identity for '&'), so the new path still rejects params it doesn't have.
 */
type InheritedSearchParams<S, P> =
  string extends keyof S ? unknown
  : // distributes, since Omit keeps only the common members of a union
  S extends unknown ?
    keyof S & keyof P extends never ?
      S
    : Omit<S, keyof P>
  : never;

export type OptionsToBodyArgument<
  O extends { body?: any },
  Method extends string | undefined,
> =
  Method extends 'POST' | 'PUT' | 'PATCH' | 'DELETE' ?
    'body' extends keyof O ?
      O['body']
    : any
  : undefined;
