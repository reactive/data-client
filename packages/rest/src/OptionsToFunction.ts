import type { FetchFunction, ResolveType } from '@data-client/endpoint';

import { PathArgs } from './pathTypes.js';
import {
  FromFallBack,
  PartialRestGenerics,
  RestFetch,
} from './RestEndpoint.js';

export type OptionsToFunction<
  O extends PartialRestGenerics,
  E extends {
    body?: any;
    path?: string;
    searchParams?: any;
    method?: string | undefined;
  },
  F extends FetchFunction,
> =
  keyof O & ArgsOptions extends never ?
    (
      this: ThisParameterType<F>,
      ...args: Parameters<F>
    ) => Promise<
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >
  : RestFetch<
      ExtendedUrlParams<O, E>,
      ExtendedBody<O, E>,
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >;

/** Options whose override changes the arguments of an endpoint. `method` alone doesn't, by design. */
export type ArgsOptions = 'path' | 'searchParams' | 'body';

/** Url params (first argument) of `E.extend(O)`
 *
 * Endpoints that never declared searchParams only accept the path's params.
 */
export type ExtendedUrlParams<
  O extends { path?: string; searchParams?: any },
  E extends { path?: string; searchParams?: any },
> = UrlParams<
  ExtendedSearchParams<
    O,
    { searchParams: DeclaredSearchParams<E['searchParams']> }
  >,
  PathArgs<Exclude<FromFallBack<'path', O, E>, undefined>>
>;

/** Keep the conditional outermost: a top-level intersection makes TypeScript name this unexported
 * alias in users' declaration files (TS2883).
 */
type UrlParams<S, P> = [S] extends [undefined] ? P : S & P;

/** searchParams that `E.extend(O)` stores. A param that moved into the new path is typed by it instead. */
export type ExtendedSearchParams<
  O extends { path?: string; searchParams?: any },
  E extends { searchParams?: any },
> =
  'searchParams' extends keyof O ? O['searchParams']
  : 'path' extends keyof O ?
    OmitParams<E['searchParams'], PathArgs<Exclude<O['path'], undefined>>>
  : E['searchParams'];

/** `S` without the members that the new path's own params `P` now type */
type OmitParams<S, P> =
  // distributes, since keyof only has the common members of a union
  S extends unknown ?
    keyof S & keyof P extends never ?
      S
    : {
        // Not Omit, which drops every named member next to an index signature.
        // The index signature covers the path's params too, so it must accept their types.
        [
          K in keyof S as string extends K ? K
          : K extends keyof P ? never
          : K
        ]: string extends K ? S[K] | P[keyof P] : S[K];
      }
  : never;

/** What resource().getList accepts when searchParams aren't declared */
export type DefaultSearchParams =
  Record<string, number | string | boolean> | undefined;

/** `S`, or `unknown` (identity for '&') when it is only the default */
type DeclaredSearchParams<S> =
  [DefaultSearchParams, S] extends [S, DefaultSearchParams] ?
    string extends keyof NonNullable<S> ?
      unknown
    : S
  : S;

/** Body argument of `E.extend(O)` */
export type ExtendedBody<
  O extends { body?: any; method?: string | undefined },
  E extends { body?: any; method?: string | undefined },
> = OptionsToBodyArgument<
  { body: FromFallBack<'body', O, E> },
  FromFallBack<'method', O, E>
>;

export type OptionsToBodyArgument<
  O extends { body?: any },
  Method extends string | undefined,
> =
  Method extends 'POST' | 'PUT' | 'PATCH' | 'DELETE' ?
    'body' extends keyof O ?
      O['body']
    : any
  : undefined;
