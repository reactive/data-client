---
'@data-client/rest': patch
---

Fix `.extend()` losing the types of options it doesn't override

[RestEndpoint.move](https://dataclient.io/rest/api/RestEndpoint#move) lost the item's path after any `.extend()` of `getList`:

```ts
const getItems = ItemResource.getList.extend({
  schema: { data: new Collection([Item]) },
});

// Before: TypeScript error
// After: compiles
getItems.move({ id: '1' }, { title: 'x' });
```

Overriding `body` dropped declared `searchParams`:

```ts
const search = new RestEndpoint({
  path: '/search',
  method: 'POST',
  searchParams: {} as { q: string },
  body: {} as { title: string },
}).extend({ body: {} as { name: string } });

// Before: TypeScript error
// After: compiles
search({ q: 'hi' }, { name: 'x' });
```

`getPage.extend({ path })` now also keeps its cursor param.

A required `body` or path param stays required after `.extend()`, so calls that leave it out are now TypeScript errors.
