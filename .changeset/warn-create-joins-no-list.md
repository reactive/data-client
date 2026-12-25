---
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
---

Warn in development when a created item joins no list because of arguments like `skip` and `limit`

A list fetched with `getList({ skip: 0, limit: 100 })` silently ignored [getList.push](https://dataclient.io/rest/api/RestEndpoint#push) and [getList.unshift](https://dataclient.io/rest/api/RestEndpoint#unshift): the create succeeded, but the new item didn't show. The warning names the arguments that kept it out. When they only limit or sort the list, list them in [nonFilterArgumentKeys](https://dataclient.io/rest/api/Collection#nonFilterArgumentKeys):

```ts
const ItemResource = resource({
  path: '/items/:id',
  schema: Item,
  searchParams: {} as { skip?: number; limit?: number },
  nonFilterArgumentKeys: ['skip', 'limit'],
});

// joins the list fetched with { skip: 0, limit: 100 }
await ctrl.fetch(ItemResource.getList.unshift, { title: 'New item' });
```
