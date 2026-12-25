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
typed as the Collection's instead of the item's fields. An updater function is now a type error, since `remove` and
`move` never ran it.

```ts
ctrl.set(getTodos.schema.remove, { userId: '1' }, [{ id: '1' }, { id: '2' }]);
```

[moveWith()](https://dataclient.io/rest/api/Collection#moveWith) now returns the type of `move` instead of `Collection`, so it can
replace `move` without a cast.

```ts
import { Collection, unshift } from '@data-client/rest';

class MyCollection<S extends any[]> extends Collection<S> {
  constructor(schema: S) {
    super(schema);
    this.move = this.moveWith(unshift);
  }
}
```
