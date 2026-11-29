---
'@data-client/core': patch
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
'@data-client/normalizr': patch
'@data-client/react': patch
'@data-client/vue': patch
---

Fix `Controller.getResponse()` and `getResponseMeta()` typing `data` as `undefined` for endpoints without a schema

`data` is now typed as the endpoint's resolved value or `undefined`, like `useCache()`. This also fixes `Snapshot.getResponse()` and `Snapshot.getResponseMeta()`, including the snapshot that update functions such as `getOptimisticResponse()` receive.

New exported types `EndpointData<E>` and `EndpointDataNullable<E>` type endpoint data for `useSuspense()`, `useLive()`, `useCache()`, `useDLE()` and Controller and Snapshot reads, so these can't disagree again. Use them to annotate your own helpers. [Docs](https://dataclient.io/rest/api/Endpoint#endpointdata)

```ts
import { Endpoint } from '@data-client/endpoint';
import type { Controller } from '@data-client/react';

const getTitle = new Endpoint(async ({ id }: { id: number }) => ({
  id,
  title: 'hi',
}));

function cachedTitle(controller: Controller, id: number) {
  const { data } = controller.getResponse(
    getTitle,
    { id },
    controller.getState(),
  );
  // Before: data is typed as undefined
  // After: data is typed as { id: number; title: string } | undefined
  return data?.title;
}
```
