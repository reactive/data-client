---
'@data-client/normalizr': patch
'@data-client/endpoint': patch
'@data-client/core': patch
'@data-client/react': patch
'@data-client/vue': patch
---

Fix [ctrl.set()](https://dataclient.io/docs/api/Controller#set) accepting an updater function that never runs

[Collection.push](https://dataclient.io/rest/api/Collection#push) with untyped rows, like
[Scalar](https://dataclient.io/rest/api/Scalar), took an updater and did nothing. It is now a type error, as it already was
for Entity rows. Pass the rows instead.

```ts
// Before: compiled, but added nothing
// After: TypeScript error
ctrl.set(getCells.schema.push, { lens: 'a' }, () => [{ id: '1' }]);

ctrl.set(getCells.schema.push, { lens: 'a' }, [{ id: '1' }]);
```
