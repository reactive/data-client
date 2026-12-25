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
    method?: string;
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

/** Options that decide the arguments of an endpoint */
export type ArgsOptions = 'path' | 'searchParams' | 'body' | 'method';

/** Url params (first argument) of `E.extend(O)`
 *
 * Endpoints that never declared searchParams only accept the path's params.
 */
export type ExtendedUrlParams<
  O extends { path?: string; searchParams?: any },
  E extends { path?: string; searchParams?: any },
> = UrlParams<
  'searchParams' extends keyof O ? O['searchParams']
  : DeclaredSearchParams<ExtendedSearchParams<O, E>>,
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
    OmitParams<E['searchParams'], keyof PathArgs<Exclude<O['path'], undefined>>>
  : E['searchParams'];

/** `S` without the members that the new path's own params now type */
type OmitParams<S, K extends PropertyKey> =
  // distributes, since Omit keeps only the common members of a union
  S extends unknown ?
    keyof S & K extends never ?
      S
    : Omit<S, K>
  : never;

/** What resource().getList accepts when searchParams aren't declared */
export type DefaultSearchParams =
  Record<string, number | string | boolean> | undefined;

/** `S`, or `unknown` (identity for '&') when it is only the default */
type DeclaredSearchParams<S> =
  DefaultSearchParams extends S ?
    string extends keyof NonNullable<S> ?
      unknown
    : S
  : S;

/** Body argument of `E.extend(O)` */
export type ExtendedBody<
  O extends { body?: any; method?: string },
  E extends { body?: any; method?: string },
> =
  'body' extends keyof O ?
    OptionsToBodyArgument<O, FromFallBack<'method', O, E>>
  : 'method' extends keyof O ?
    // DELETE only sends a body when its own options declare one
    | OptionsToBodyArgument<E, O['method']>
    | (O['method'] extends 'DELETE' ? undefined : never)
  : OptionsToBodyArgument<E, E['method']>;

export type OptionsToBodyArgument<
  O extends { body?: any },
  Method extends string | undefined,
> =
  Method extends 'POST' | 'PUT' | 'PATCH' | 'DELETE' ?
    'body' extends keyof O ?
      O['body']
    : any
  : undefined;
