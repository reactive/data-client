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
  keyof O & ('path' | 'body' | 'searchParams') extends never ?
    (
      this: ThisParameterType<F>,
      ...args: Parameters<F>
    ) => Promise<
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >
  : RestFetch<
      ExtendedUrlParams<O, E>,
      OptionsToBodyArgument<
        'body' extends keyof O ? O : E,
        'method' extends keyof O ? O['method'] : E['method']
      >,
      O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
    >;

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
  PathArgs<Exclude<'path' extends keyof O ? O['path'] : E['path'], undefined>>
>;

/** Keep the conditional outermost: a top-level intersection makes TypeScript name this unexported
 * alias in users' declaration files (TS2883).
 */
type UrlParams<S, P> = [S] extends [undefined] ? P : S & P;

/** The searchParams option of `E.extend(O)` */
export type ExtendedSearchParams<
  O extends { path?: string; searchParams?: any },
  E extends { searchParams?: any },
> =
  'searchParams' extends keyof O ? O['searchParams']
  : 'path' extends keyof O ?
    OmitParams<E['searchParams'], keyof PathArgs<Exclude<O['path'], undefined>>>
  : E['searchParams'];

/** `S` without the members that the new path's own params now type */
type OmitParams<S, K> =
  // distributes, since Omit keeps only the common members of a union
  S extends unknown ?
    keyof S & K extends never ?
      S
    : Omit<S, K & string>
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

export type OptionsToBodyArgument<
  O extends { body?: any },
  Method extends string | undefined,
> =
  Method extends 'POST' | 'PUT' | 'PATCH' | 'DELETE' ?
    'body' extends keyof O ?
      O['body']
    : any
  : undefined;
