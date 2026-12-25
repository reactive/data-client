---
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
---

Fix [ctrl.fetch()](https://dataclient.io/docs/api/Controller#fetch) result type when removing several items

Sending a list to [getList.remove](https://dataclient.io/rest/api/RestEndpoint#remove) resolves a list, but was typed as
one item.

```ts
const removed = await ctrl.fetch(getTodos.remove, [{ id: '1' }, { id: '2' }]);

// Before: TypeScript error, removed was typed as Todo
// After: removed is Todo[]
removed.map(todo => todo.title);
```

[ctrl.set()](https://dataclient.io/docs/api/Controller#set) with [Collection.remove](https://dataclient.io/rest/api/Collection#remove)
or [Collection.move](https://dataclient.io/rest/api/Collection#move) also accepts a list now. The args of `remove` are now
typed as the Collection's instead of the item's fields. The args of `move` can be any
params, like a path param the item doesn't have. An updater function is now a type error, since `remove` and
`move` never ran it.

```ts
ctrl.set(getTodos.schema.remove, { userId: '1' }, [{ id: '1' }, { id: '2' }]);
```

The first argument of an [update](https://dataclient.io/rest/api/RestEndpoint#update) callback on `remove` or `move` is
now typed as a list, which is what it always was, even for one item.
