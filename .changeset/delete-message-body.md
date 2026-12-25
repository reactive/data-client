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

A `process()` override on `delete` that only returned the params is no longer needed, unless the server sends a placeholder like `{ "id": null }`: the response's own members win over the params. A `Union` resource, or a `delete` extended with another `schema`, still gets the response as is.

Calling `ItemResource.delete()` directly now resolves to the params plus the response's members, instead of only the response.
