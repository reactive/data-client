---
'@data-client/core': patch
'@data-client/react': patch
'@data-client/vue': patch
---

Fix [ctrl.fetch()](https://dataclient.io/docs/api/Controller#fetch) result type for list arguments with a one-item response

A custom Endpoint that adds one item, and takes an array such as `[userId, title]` as its last argument, was typed as
resolving a list. Its own response type now decides.

```ts
const pushTodo = new Endpoint(
  async ([userId, title]: [string, string]) => ({ id: '1', userId, title }),
  { name: 'pushTodo', schema: getTodos.schema.push, sideEffect: true },
);
const todo = await ctrl.fetch(pushTodo, ['1', 'Buy milk']);

// Before: todo was typed as Todo[]
// After: todo is Todo
```
