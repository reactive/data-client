---
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
---

Fix `Query` with an object-literal schema as an endpoint's `schema`

Fetching threw `this.schema.normalize is not a function`. It worked only with [useQuery()](https://dataclient.io/docs/api/useQuery), so endpoints had to wrap the object in `schema.Object`.

```ts
const getProfile = new RestEndpoint({
  path: '/profile',
  schema: new Query({ author: User, pinned: Post }, ({ author, pinned }) =>
    author ?
      `${author.name}: ${pinned?.title ?? 'nothing pinned'}`
    : undefined,
  ),
});
```
