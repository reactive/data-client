---
'@data-client/rest': patch
---

Fix types of `push`, `unshift`, `assign`, `remove` and `move` when a list's response object has number or boolean members

A member like `count: 0` next to the [Collection](https://dataclient.io/rest/api/Collection) kept these endpoints from
finding its type. `getOptimisticResponse()` then had to return `never`, bodies could be rejected, and
`controller.fetch()` resolved `any`.

```ts
const getItems = ItemResource.getList.extend({
  schema: { data: new Collection([Item]), count: 0 },
});

const createItem = getItems.unshift.extend({
  body: {} as { title: string },
  getOptimisticResponse(snap, body) {
    // Before: return body as never;
    return body;
  },
});
```

These endpoints now type bodies and results from the list's items, as unwrapped lists do. Code
that relied on the `any` result can get new type errors where it doesn't match the item. With a second
Collection in the response, the type is a union of both, though these endpoints use only
[the first one that supports the operation](https://dataclient.io/rest/api/RestEndpoint#specialized-extenders).
Collections more than eight objects deep are no longer found, with `schema.Object` counting as two.

Lists inside objects typed by an interface, and optional or conditional ones like `data: show && list`, are now found too.

New exports:

- `ExtractCollection` type: lets libraries emit declarations for functions that return these endpoints
