# Generated OpenAPI client → @data-client/rest Migration

Replace each generated function the repository calls, tests included, with an endpoint, but keep the generated types, so renaming or retyping most fields in the spec is still a type error after the client is regenerated:

```ts
import type { ItemPublic, ItemsPublic, itemsReadItemsData } from '@/client';

// Record makes a renamed optional field an error too
export class Item extends Entity implements ItemPublic, Record<keyof ItemPublic, unknown> {
  id = '';
  title = '';
  subtitle: string | undefined = undefined; // optional in the spec
}

export const getItems = new BaseEndpoint({
  path: '/items',
  searchParams: {} as itemsReadItemsData['query'],
  // hooks take their types from the schema: check its keys, and type its plain fields
  schema: { data: [Item], count: 0 as ItemsPublic['count'] } satisfies Record<keyof ItemsPublic, unknown>,
  // without this, calling getItems() directly returns `any`
  process(value): ItemsPublic {
    return value;
  },
});
```

- For a field the Entity types differently, such as a date its `static schema` parses, use `implements Omit<ItemPublic, 'created_at'>, Record<keyof ItemPublic, unknown>`, which checks only that field's name.
- Keep what a generated function does that its types don't show, such as a form-encoded body (pass `URLSearchParams`) or a response transform (dates, key case), using the overrides in the skill's Step 3.
- An endpoint's `process()` replaces the one in `BaseEndpoint`. When `BaseEndpoint` has one, take `(value, ...args)` and return `BaseEndpoint.prototype.process.call(this, value, ...args)` instead of `value`.
- Never edit generated files.
- When nothing in the repository calls the generated functions, configure the generator to emit only types plus any other output the app uses (mocks, validators), regenerate, and uninstall the HTTP library if it is now unused.
