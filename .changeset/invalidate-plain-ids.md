---
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
---

Fix `Invalidate` ignoring plain ids, and `Union` items whose type is not in the response

Both left the entities in the store without an error.

```ts
// DELETE /posts?ids=5,6 -> ["5", "6"]
const deleteMany = PostResource.getList.extend({
  method: 'DELETE',
  schema: [new Invalidate(Post)],
});
// posts 5 and 6 are now invalidated

// DELETE /feed/7 -> { "id": "7" }
const deleteItem = new RestEndpoint({
  path: '/feed/:id',
  method: 'DELETE',
  schema: new Invalidate(new Union({ post: Post, link: Link }, 'type')),
});
// whichever of Post 7 and Link 7 is in the store is now invalidated
```

If several types in a `Union` have an entity with that id in the store, none are invalidated. The delete is stored as failed, and development logs the error.
