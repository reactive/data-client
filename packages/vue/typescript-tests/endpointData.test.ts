import type { EndpointData, EndpointDataNullable } from '@data-client/core';
import { Endpoint } from '@data-client/endpoint';
import type { ComputedRef, DeepReadonly } from 'vue';

import useCache from '../src/consumers/useCache';
import useDLE from '../src/consumers/useDLE';
import useFetch from '../src/consumers/useFetch';
import useLive from '../src/consumers/useLive';
import useSuspense from '../src/consumers/useSuspense';

// Compile-time only (checked by tsconfig.test.json, not run by jest).
// Vue composables type endpoint data exactly like EndpointData /
// EndpointDataNullable; exact equality fails on `any` and on `undefined`.
// See packages/react/typescript-tests/endpointData.test.ts for core and react.

type Eq<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true
  : false;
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
declare const cond: { value: boolean };
declare const plain: EndpointData<typeof getPlain>;
declare const maybePlain: EndpointDataNullable<typeof getPlain>;

async () => {
  exactly<Plain>()(plain);
  exactly<Plain | undefined>()(maybePlain);
  exactly<DeepReadonly<ComputedRef<Plain>>>()(await useSuspense(getPlain, 5));
  exactly<DeepReadonly<ComputedRef<Plain | undefined>>>()(
    await useSuspense(getPlain, () => (cond.value ? 5 : null)),
  );
  exactly<DeepReadonly<ComputedRef<Plain>>>()(await useLive(getPlain, 5));
  exactly<ComputedRef<Plain | undefined>>()(
    useCache(getPlain, () => (cond.value ? 5 : null)),
  );
  exactly<Plain | undefined>()(
    useDLE(getPlain, () => (cond.value ? 5 : null)).data.value,
  );
  exactly<Plain | undefined>()(useDLE(getPlain, 5).data.value);
  exactly<Plain>()(await useFetch(getPlain, 5).value);
};
