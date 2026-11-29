import type {
  EndpointData,
  EndpointDataNullable,
  ResultEntry,
  State,
} from '@data-client/core';
import type { Controller } from '@data-client/core';
import { Endpoint } from '@data-client/endpoint';
import type * as Ep from '@data-client/endpoint';
import type { SnapshotInterface } from '@data-client/endpoint';
import type * as N from '@data-client/normalizr';
import { CoolerArticle, CoolerArticleResource } from '__tests__/new';

import useCache from '../src/hooks/useCache';
import useDLE from '../src/hooks/useDLE';
import useDLENative from '../src/hooks/useDLE.native';
import useFetch from '../src/hooks/useFetch';
import useLive from '../src/hooks/useLive';
import useSuspense from '../src/hooks/useSuspense';
import useSuspenseNative from '../src/hooks/useSuspense.native';

// Compile-time only (checked by tsconfig.test.json, not run by jest).
// Every read API must type endpoint data exactly like EndpointData /
// EndpointDataNullable, for endpoints with and without a schema and with
// value, null and maybe-null args. Exact equality fails on `any` and on
// `undefined`, the two ways a hand-written copy has drifted before.

type Eq<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true
  : false;
function assert<T extends true>(): T | undefined {
  return undefined;
}
/** Fails to compile unless the value's type is exactly Expected */
const exactly =
  <Expected>() =>
  <Actual>(
    value: Actual,
    ..._exact: Eq<Actual, Expected> extends true ? [] : [never]
  ) =>
    value;

const getPlain = new Endpoint(async (id: number) => ({ id, name: 'plain' }));
type Plain = { id: number; name: string };
const getArticle = CoolerArticleResource.get;
declare const state: State<unknown>;
declare const id: number | null;
declare const controller: Controller;
declare const snapInterface: SnapshotInterface;

// the owners
assert<Eq<EndpointData<typeof getPlain>, Plain>>();
assert<Eq<EndpointDataNullable<typeof getPlain>, Plain | undefined>>();
assert<Eq<EndpointData<typeof getArticle>, CoolerArticle>>();
assert<
  Eq<EndpointDataNullable<typeof getArticle>, CoolerArticle | undefined>
>();
assert<Eq<ResultEntry<typeof getPlain>, Plain>>();
assert<
  Eq<ResultEntry<typeof getArticle>, N.Normalize<typeof getArticle.schema>>
>();
// endpoint's mirror matches normalizr's
assert<Eq<Ep.EndpointData<typeof getPlain>, N.EndpointData<typeof getPlain>>>();
assert<
  Eq<Ep.EndpointData<typeof getArticle>, N.EndpointData<typeof getArticle>>
>();
// schema-less only: endpoint's DenormalizeNullable keeps nested members, so
// EndpointDataNullable of an entity schema differs between the mirrors by design
assert<
  Eq<
    Ep.EndpointDataNullable<typeof getPlain>,
    N.EndpointDataNullable<typeof getPlain>
  >
>();
assert<
  Eq<Ep.ResultEntry<typeof getArticle>, N.ResultEntry<typeof getArticle>>
>();

// core: Controller, Snapshot, SnapshotInterface
() => {
  const snap = controller.snapshot(state);
  exactly<Plain | undefined>()(controller.getResponse(getPlain, 5, state).data);
  exactly<Plain | undefined>()(
    controller.getResponseMeta(getPlain, id, state).data,
  );
  exactly<CoolerArticle | undefined>()(
    controller.getResponse(getArticle, { id: 5 }, state).data,
  );
  exactly<Plain | undefined>()(
    snap.getResponse(getPlain, id === null ? null : id).data,
  );
  exactly<CoolerArticle | undefined>()(
    snap.getResponseMeta(getArticle, null).data,
  );
  exactly<Plain | undefined>()(snapInterface.getResponse(getPlain, 5).data);
  const g = snapInterface.getResponseMeta(getArticle, { id: 5 }).data;
  g satisfies CoolerArticle | undefined;
  // @ts-expect-error not any, and may be undefined
  g.title;
  exactly<Promise<Plain>>()(controller.fetchIfStale(getPlain, 5));
  exactly<Promise<Plain>>()(controller.fetch(getPlain, 5));
  exactly<Promise<CoolerArticle>>()(controller.fetch(getArticle, { id: 5 }));
};

// react hooks (web and native)
() => {
  exactly<Plain>()(useSuspense(getPlain, 5));
  exactly<Plain | undefined>()(useSuspense(getPlain, id === null ? null : id));
  exactly<CoolerArticle | undefined>()(useSuspenseNative(getArticle, null));
  exactly<Plain>()(useLive(getPlain, 5));
  // useFetch keeps its own conditional (see plans/next-breaking-release.md)
  useFetch(getPlain, 5) satisfies PromiseLike<Plain>;
  useFetch(getPlain, null) satisfies undefined | PromiseLike<Plain | undefined>;
  exactly<Plain | undefined>()(useCache(getPlain, id === null ? null : id));
  exactly<CoolerArticle | undefined>()(useCache(getArticle, { id: 5 }));
  exactly<Plain | undefined>()(useDLE(getPlain, id === null ? null : id).data);
  exactly<CoolerArticle | undefined>()(
    useDLENative(getArticle, id === null ? null : { id }).data,
  );
};
