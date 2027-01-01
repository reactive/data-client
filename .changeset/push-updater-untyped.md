---
'@data-client/normalizr': patch
'@data-client/endpoint': patch
'@data-client/rest': patch
'@data-client/graphql': patch
'@data-client/core': patch
'@data-client/react': patch
'@data-client/vue': patch
---

Fix [ctrl.set()](https://dataclient.io/docs/api/Controller#set) accepting values that add nothing

[Collection.push](https://dataclient.io/rest/api/Collection#push) with untyped rows, like
[Scalar](https://dataclient.io/rest/api/Scalar), took an updater, or an id without its row, and did nothing. Both are now type
errors. Pass the rows instead.

```ts
// Before: compiled, but added nothing
// After: TypeScript error
ctrl.set(getCells.schema.push, { lens: 'a' }, () => [{ id: '1' }]);
ctrl.set(getCells.schema.push, { lens: 'a' }, '1');

ctrl.set(getCells.schema.push, { lens: 'a' }, [{ id: '1' }]);
```
