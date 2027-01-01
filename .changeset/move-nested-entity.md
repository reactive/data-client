---
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
---

Fix [Collection.move](https://dataclient.io/rest/api/Collection#move) removing an item from all lists when its list depends on a nested Entity

```ts
class Post extends Entity {
  id = '';
  group = Group.fromJS();
  static schema = { group: Group };
}
const getPosts = new RestEndpoint({
  path: '/posts',
  searchParams: {} as { group: string },
  schema: new Collection([Post]),
});

// Before: the post was in no list
// After: the post is in the list of group 'b'
ctrl.set(getPosts.schema.move, { id: '1' }, { id: '1', group: { id: 'b' } });
```
