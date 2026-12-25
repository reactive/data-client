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

`getPage.extend({ path })` now keeps its cursor param, and `update.extend({ path })` keeps its `body` type. An
optional `body` stays optional, so `extend({ path })` on a `DELETE` endpoint can be called with only its params.

These types can report new errors in code that uses an extended endpoint:

- Calls that leave out a required `body` or path param, or pass the wrong `body`.
- `process()` and other callbacks that read an undeclared param, or that read `params` as if it were always there.
- Callbacks of a mutation whose `searchParams` are all optional and whose `path` has no params. Its first argument can be
  the params or the body, as with any endpoint. If it takes no search params, remove them, as below.
- Generic `RestEndpoint` subclasses that declare `body?:` or `searchParams?:`. Remove the `?`.

```ts
ItemResource.getList.push.extend({
  path: '/items/import',
  searchParams: undefined,
  body: {} as { title: string },
  process(value, body) {
    return { ...value, title: body.title };
  },
});
```
