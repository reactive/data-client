---
'@data-client/rest': patch
---

Fix `resource().delete` keeping the item when the server's response has no primary key

Many servers answer a delete with only a message. The call succeeded, but the item stayed in the store and in every list. Production logged nothing. `delete` now fills in what the response leaves out from the url params, so the item is removed.

```ts
const ItemResource = resource({ path: '/items/:id', schema: Item });

// DELETE /items/5 -> { "message": "Item deleted successfully" }
await ctrl.fetch(ItemResource.delete, { id: '5' });
// item 5 is gone from ItemResource.getList
```

A `process()` override on `delete` that only returned the params is no longer needed.

Three things to check when upgrading:

- **Failures sent as a success:** any successful response now removes the item, including a `200` with `{ "success": false }` or a `202` for a queued delete. Throw from `process()` to keep it.
- **A parent's id in the path:** with an empty response, `/posts/:id/comments/:commentId` used to remove the comment whose `id` is the post's. It now removes nothing, and development logs an error. Return the comment's pk from `process()`: `(value, { commentId }) => ({ id: commentId })`.
- **Calling `ItemResource.delete()` directly:** when the response has no pk, the call now resolves to the params plus the response's members. A string or array response is dropped, leaving only the params.

When `delete` is extended with a `schema` that isn't an `Invalidate`, the response is still used as is.
