---
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
---

Fix [Collection.move](https://dataclient.io/rest/api/Collection#move) doing nothing in lists of several Entity types

An item in a [Union](https://dataclient.io/rest/api/Union) list stayed in its old list. The move threw while updating the
store, and the update was dropped.

```ts
const getFeed = new RestEndpoint({
  path: '/feed',
  searchParams: {} as { group: string },
  schema: new Collection([new Union({ post: Post, link: Link }, 'type')]),
});

// Now moves the post from group 'a' to group 'b'
ctrl.set(
  getFeed.schema.move,
  { id: '1' },
  { id: '1', type: 'post', group: 'b' },
);
```

Also, a list with the same item twice now moves it to its last place only. Before, the item ended up in both lists.
