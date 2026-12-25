---
'@data-client/rest': patch
---

Fix `.extend({ path })` dropping the `searchParams` type

Overriding `path` on an endpoint that declares `searchParams` made TypeScript reject those params, unless you repeated
`searchParams` in the same call. They now carry over to the new path, for `RestEndpoint.extend()` and `resource().extend()`.
A param that the new path also has takes the path's type.

```ts
const ItemResource = resource({
  path: '/items/:id',
  schema: Item,
  searchParams: {} as { skip?: number },
});
const getItems = ItemResource.getList.extend({ path: '/items/' });

// Before: TypeScript error
// After: compiles
getItems({ skip: 1 });
```

Required `searchParams` stay required on the new path, so a call that leaves them out is now a TypeScript error. If the
new path takes no search params, remove them with `searchParams: undefined`:

```ts
const search = new RestEndpoint({
  path: '/search',
  searchParams: {} as { q: string },
});
const getRecent = search.extend({ path: '/recent', searchParams: undefined });
getRecent();
```
