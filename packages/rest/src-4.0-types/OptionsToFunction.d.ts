import type { FetchFunction, ResolveType } from '@data-client/endpoint';

import { PathArgs } from './pathTypes.js';
import { PartialRestGenerics } from './RestEndpoint.js';

export type OptionsToFunction<
  O extends PartialRestGenerics,
  E extends { body?: any; path?: string; method?: string },
  F extends FetchFunction,
> = (
  this: ThisParameterType<F>,
  ...args: any
) => Promise<
  O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>
>;

/** Without the searchParams `E` declares: PathArgs takes any string or number param here */
export type ExtendedUrlParams<
  O extends { path?: string; searchParams?: any },
  E extends { path?: string; searchParams?: any },
> =
  'searchParams' extends keyof O ?
    ([O['searchParams']] extends [undefined] ? unknown : O['searchParams']) &
      PathArgs<
        Exclude<'path' extends keyof O ? O['path'] : E['path'], undefined>
      >
  : PathArgs<
      Exclude<'path' extends keyof O ? O['path'] : E['path'], undefined>
    >;

export type ExtendedSearchParams<
  O extends { searchParams?: any },
  E extends { searchParams?: any },
> = 'searchParams' extends keyof O ? O['searchParams'] : E['searchParams'];

/** What resource().getList accepts when searchParams aren't declared */
export type DefaultSearchParams =
  Record<string, number | string | boolean> | undefined;

export type OptionsToBodyArgument<
  O extends { body?: any },
  Method extends string | undefined,
> = any;
