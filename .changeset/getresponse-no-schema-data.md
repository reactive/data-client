---
'@data-client/core': patch
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
'@data-client/normalizr': patch
'@data-client/react': patch
'@data-client/vue': patch
---

Fix `getResponse()` and `getResponseMeta()` typing `data` as `undefined` for endpoints without a schema

Affects Controller, Snapshot, and the `snap` that `getOptimisticResponse()` receives.

```ts
// store settings are plain JSON, so this endpoint has no schema
const getSettings = new RestEndpoint({
  path: '/settings',
  process(value): { taxRate: number } {
    return value;
  },
});

const addToCart = new RestEndpoint({
  path: '/cart/items',
  method: 'POST',
  body: {} as { productId: string; price: number },
  schema: CartItem,
  getOptimisticResponse(snap, body) {
    const { data: settings } = snap.getResponse(getSettings);
    return {
      ...body,
      id: `optimistic-${snap.fetchedAt}`,
      // Before: Property 'taxRate' does not exist on type 'never'.
      tax: body.price * (settings?.taxRate ?? 0),
    };
  },
});
```

New exported types `EndpointData<E>` and `EndpointDataNullable<E>` are what `useSuspense()`, `useCache()`, `useDLE()`, `useLive()` and these reads return. Use them to annotate your own helpers. [Docs](https://dataclient.io/rest/api/Endpoint#endpointdata)
