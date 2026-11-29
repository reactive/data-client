# @data-client/vue

## 0.19.2

### Patch Changes

- [#4718](https://github.com/reactive/data-client/pull/4718) [`20d93f0`](https://github.com/reactive/data-client/commit/20d93f038a7ed0b750157e9a164d4e7754f3fcec) - Fix `getResponse()` and `getResponseMeta()` typing `data` as `undefined` for endpoints without a schema

  Affects Controller, Snapshot, and the `snap` that `getOptimisticResponse()` receives.

  ```ts
  // store settings are plain JSON, so this endpoint has no schema
  const getSettings = new RestEndpoint({
    path: '/settings',
    process(value): { taxRate: number } {
      return value;
    },
  });

  const addToCart = new RestEndpoint({
    path: '/cart/items',
    method: 'POST',
    body: {} as { productId: string; price: number },
    schema: CartItem,
    getOptimisticResponse(snap, body) {
      const { data: settings } = snap.getResponse(getSettings);
      return {
        ...body,
        id: `optimistic-${snap.fetchedAt}`,
        // Before: Property 'taxRate' does not exist on type 'never'.
        tax: body.price * (settings?.taxRate ?? 0),
      };
    },
  });
  ```

  New exported types `EndpointData<E>` and `EndpointDataNullable<E>` are what `useSuspense()`, `useCache()`, `useDLE()`, `useLive()` and these reads return. Use them to annotate your own helpers. [Docs](https://dataclient.io/rest/api/Endpoint#endpointdata)

- Updated dependencies [[`20d93f0`](https://github.com/reactive/data-client/commit/20d93f038a7ed0b750157e9a164d4e7754f3fcec)]:
  - @data-client/core@0.19.2

## 0.19.1

### Patch Changes

- [#4709](https://github.com/reactive/data-client/pull/4709) [`a218d22`](https://github.com/reactive/data-client/commit/a218d2231e5c6a6d2d1b74762f43e42484e04c24) - Fix `useDLE()` typing `data` as `undefined` for endpoints without a schema when args can be `null`

  When an endpoint has no `schema` and its args can be `null` (to skip the fetch), `data` is now typed as the endpoint's resolved value or `undefined`, matching `useSuspense()` and `useCache()`.

  ```tsx
  import { Endpoint } from '@data-client/endpoint';
  import { useDLE } from '@data-client/react';

  const getTitle = new Endpoint(async ({ id }: { id: number }) => ({
    id,
    title: 'hi',
  }));

  function Title({ id }: { id: number | null }) {
    const { data } = useDLE(getTitle, id === null ? null : { id });
    // Before: data is typed as undefined
    // After: data is typed as { id: number; title: string } | undefined
    return <h1>{data?.title}</h1>;
  }
  ```

## 0.19.0

### Minor Changes

- [#4393](https://github.com/reactive/data-client/pull/4393) [`a32740d`](https://github.com/reactive/data-client/commit/a32740d14de86b7006ccc497484dd52c0bc54c23) - BREAKING: `globalThis.__DC__` replaces `globalThis.__DC_CONTROLLERS__` in development, with each store's Controller and recent actions

  Coding agents and console debugging can reach the store with the [Controller](https://dataclient.io/docs/api/Controller)
  methods they already know, and see what it dispatched, including the fetches made while the page loaded, without
  the Redux DevTools extension. `__DC__.controller` and `__DC__.actions` read the page's store. Each access looks
  the store up again, so it keeps working after a provider remounts. Production builds don't include it.

  ```js title="Browser DevTools console"
  __DC__.actions.slice(-10);

  // Response for a key in the action log, without importing its endpoint
  const c = __DC__.controller;
  const a = __DC__.actions.findLast(
    a => a.args && !a.endpoint?.sideEffect && a.key?.includes('/todos'),
  );
  c.getResponse(a.endpoint, ...a.args, c.getState()).data;
  ```

  With several stores on a page, `__DC__.stores` lists their keys and setting `__DC__.store` picks one. Stores with
  the same devtools name each get their own key (`'Data Client: My App (2)'`, `(3)`, ...) instead of the second hiding
  the first. Debugging code that read `globalThis.__DC_CONTROLLERS__` reads `__DC__` instead:

  ```js title="Browser DevTools console"
  // before
  __DC_CONTROLLERS__.get('Data Client: My App').getState();
  // after
  __DC__.store = 'Data Client: My App';
  __DC__.controller.getState();
  ```

  To keep memory small, only the newest 20 actions keep their payloads (older fetches of endpoints without side
  effects keep their `args`), and each polling key (endpoint and args) keeps only its last two polls
  (`maxPollingActions`, default 4 actions). See [DevToolsManager](https://dataclient.io/docs/api/DevToolsManager#controllers).

- [#4657](https://github.com/reactive/data-client/pull/4657) [`a5b78e2`](https://github.com/reactive/data-client/commit/a5b78e2f8ac1422de6fb2fc629a0cb1e61349b64) - BREAKING: [Controller.fetchIfStale()](https://dataclient.io/docs/api/Controller#fetchIfStale) always returns a Promise, and is safe to call without awaiting

  `fetchIfStale()` now always returns a Promise of the latest fetch's outcome, and fetches only when the cache is stale. A
  call you don't await can't reject unhandled, because the error is already stored like any fetch error, so components
  reading that endpoint handle it as usual.

  | Question                                                                                                                                   | Before                                     | After                                                                  |
  | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ | ---------------------------------------------------------------------- |
  | What does the call return?                                                                                                                 | The data when fresh, a Promise when stale  | Always a Promise                                                       |
  | An unawaited call's fetch fails. What happens?                                                                                             | Unhandled rejection                        | No unhandled rejection; the error is stored, as before                 |
  | What does `await` give when the latest fetch failed within [errorExpiryLength](https://dataclient.io/rest/api/Endpoint#errorexpirylength)? | `undefined`                                | Rejects with that error                                                |
  | How do I check freshness without fetching?                                                                                                 | Check the result with `instanceof Promise` | [getResponse()](https://dataclient.io/docs/api/Controller#getResponse) |

  ```ts
  async function issueLoader(ctrl: Controller, id: number) {
    // start the comments request without waiting for it; no .catch() needed
    ctrl.fetchIfStale(CommentResource.getList, { issueId: id });
    // wait for the issue; rejects if its fetch fails
    await ctrl.fetchIfStale(IssueResource.get, { id });
  }
  ```

  Why the synchronous return went away: `fetchIfStale()` first returned `undefined` for fresh data
  ([#2743](https://github.com/reactive/data-client/pull/2743)). [#2745](https://github.com/reactive/data-client/pull/2745)
  returned the cached data instead, so that `await fetchIfStale()` resolves the data either way. The synchronous value was
  a side effect of that fix, and `await` still works. Keeping it would mean the natural prefetch code breaks: one call
  can't return plain data and also support `.catch()`. Its type was a union, so code had to check `instanceof Promise`
  before using it, and router loaders (React Router, TanStack Router) await whatever they get anyway.

  To check whether data is cached and fresh without fetching, use
  [Controller.getResponse()](https://dataclient.io/docs/api/Controller#getResponse), which is synchronous:

  ```ts
  const { data, expiryStatus, expiresAt } = ctrl.getResponse(
    IssueResource.get,
    { id },
    ctrl.getState(),
  );
  const fresh =
    expiryStatus !== ExpiryStatus.Invalid && Date.now() <= expiresAt;
  ```

  What to check when upgrading. `npx @data-client/codemods v0.19 src/` handles the first three:

  - **Code that reads the result as data**, such as `instanceof Promise`, `.title`, destructuring or an `if` on it:
    `await` it. The codemod adds a `TODO(data-client)` comment above each one it finds. The type checker flags property
    reads it misses, like results passed through other functions.
  - **Tests that mock the old return**: `spyOn(ctrl, 'fetchIfStale').mockReturnValue(data)` becomes
    `.mockResolvedValue(data)`.
  - **`Promise.resolve(ctrl.fetchIfStale(...))`** wrappers are no longer needed, and the codemod removes them.
  - **Error monitoring**: failures of calls you don't await no longer reach global unhandled-rejection handlers: the
    browser console's "Uncaught (in promise)" error, error trackers that capture unhandled rejections (like Sentry), and
    Node's `unhandledRejection` event. To report every failed fetch, awaited or not, add an
    [error reporting Manager](https://dataclient.io/docs/concepts/managers#error-reporting).
  - **Loaders that await it** now reject when the latest fetch failed within errorExpiryLength, as they already did when
    a stale fetch failed, so the router's error UI shows the error instead of the component's error boundary. To keep
    waiting but leave the error to the component, add `.catch(() => {})` to that call.
  - **`.then()` chains**: a `.then()` on the result makes a new Promise, so end the chain with `.catch()` as usual.
  - **Controller subclasses** that override `fetchIfStale()` must return a Promise.

  #### Before

  ```ts
  const issue = ctrl.fetchIfStale(IssueResource.get, { id });
  if (!(issue instanceof Promise)) render(issue);
  ```

  #### After

  ```ts
  const issue = await ctrl.fetchIfStale(IssueResource.get, { id });
  render(issue);
  ```

- [#4382](https://github.com/reactive/data-client/pull/4382) [`31f3ddb`](https://github.com/reactive/data-client/commit/31f3ddbc178ade2a7f59f7029a54c416df70e003) - BREAKING: [Manager.middleware](https://dataclient.io/docs/api/Manager#middleware) is required; `getMiddleware()` is removed

  A Manager without `middleware`, including one that still uses `getMiddleware()` (replaced in v0.14), is now a
  TypeScript error, and throws in development when `DataProvider` or `DataClientPlugin` mounts. Rename `getMiddleware()`
  to a `middleware` property:

  ```ts
  // before
  getMiddleware = (): Middleware => controller => next => async action =>
    next(action);
  // after
  middleware: Middleware = controller => next => async action => next(action);
  ```

- [#4601](https://github.com/reactive/data-client/pull/4601) [`433dcfb`](https://github.com/reactive/data-client/commit/433dcfbe620e4fc4b5257e3b11f520d68fd7e915) - BREAKING: `managers` is a function that creates each store's [Managers](https://dataclient.io/docs/api/Manager#lifetimes)

  [DataProvider](https://dataclient.io/docs/api/DataProvider#managers), [DataClientPlugin](https://dataclient.io/docs/api/DataClientPlugin#managers) and `prepareStore()` call it once for each store, so a remounted `DataProvider` gets new Managers. Arrays are no longer accepted. Define the function at module level:

  ```tsx title="Before"
  const managers = [new MyManager(), ...getDefaultManagers()];

  <DataProvider managers={managers}>
  ```

  ```tsx title="After"
  const managers = () => [new MyManager(), ...getDefaultManagers()];

  <DataProvider managers={managers}>
  ```

  `npx @data-client/codemods v0.19 src/` converts arrays, `getDefaultManagers()` and Vue's plugin options.

  A Manager's code lives at one of three lifetimes:

  | Lifetime | Lasts                   | Holds                                                      |
  | -------- | ----------------------- | ---------------------------------------------------------- |
  | Config   | the page                | options passed to the constructor, like a URL or callbacks |
  | Store    | one store               | instance fields about the store, like fetches in flight    |
  | Active   | `init()` to `cleanup()` | timers, connections and listeners                          |

  So a constructor only stores its options. React can construct Managers for a store it then discards, so a constructor must not open anything.

  [`init(state)`](https://dataclient.io/docs/api/Manager#init) now gets the store's current state, including when Managers resume after `cleanup()`. Before, it got the initial state. `initManager()` no longer takes a third argument, so custom providers drop it.

  [DevToolsManager](https://dataclient.io/docs/api/DevToolsManager) connects to the Redux DevTools extension in `init()` instead of its constructor, so Managers React discards never connect. Stores mounted at the same time show under their own name in the extension, like `'Data Client: My App (2)'`.

  Why: [#2791](https://github.com/reactive/data-client/pull/2791) made the default Managers one set per `DataProvider` as a first step toward multiple providers. A custom array still shared its instances, so a remounted `DataProvider` inherited state about the old store.

### Patch Changes

- [#4593](https://github.com/reactive/data-client/pull/4593) [`6855822`](https://github.com/reactive/data-client/commit/6855822af2adcb024495a2394bcb7ce7bf7918ac) - Support React [`<Activity>`](https://react.dev/reference/react/Activity) above [DataProvider](https://dataclient.io/docs/api/DataProvider)

  ```tsx
  <Activity mode={tab === 'posts' ? 'visible' : 'hidden'}>
    <DataProvider>
      <Posts />
    </DataProvider>
  </Activity>
  ```

  Most apps should still put `DataProvider` at the root, above everything, including `<Activity>`. That still works as before.

  Before, hiding a `DataProvider` dropped responses, so [useSuspense()](https://dataclient.io/docs/api/useSuspense) could stay suspended forever, optimistic updates never settled, `controller.fetch()` never resolved, and [useSubscription()](https://dataclient.io/docs/api/useSubscription) stopped polling for good. Now a hidden `DataProvider` keeps working, and promises resolve once it is shown.

  A `DataProvider` remounted with the same `managers` also no longer waits on a fetch the unmounted one started, and responses for the unmounted one stay out of the new store.

  A response to a fetch started before [`resetEntireStore()`](https://dataclient.io/docs/api/Controller#resetEntireStore) is now always dropped, even when it lands before the reset commits. A response also no longer settles an in-flight fetch of the same key that has a later `fetchedAt`; that fetch waits for its own response. Custom managers that call [`controller.resolve()`](https://dataclient.io/docs/api/Controller#resolve) should pass the `fetchedAt` of the fetch action they are resolving (`action.meta.fetchedAt`).

- [#4407](https://github.com/reactive/data-client/pull/4407) [`b475613`](https://github.com/reactive/data-client/commit/b4756135b70e4fb79e9146114a1266b4f7b4a4cb) - Ship agent skills inside the packages

  Coding agents can now follow the skills for the version you have installed instead of guessing from older releases. Each package carries the skills it covers, and the new `data-client-skills` command (in `@data-client/react`, `vue`, `rest`, `graphql` and `endpoint`, so repos with only API definitions get it too) links them into `.agents/skills`, with `.claude/skills` linking to it, where Claude Code, Cursor and Codex load them as their own:

  ```bash
  npx --no data-client-skills
  ```

  Commit the links. They point into `node_modules`, so they follow upgrades; run it again after adding, removing or upgrading `@data-client` packages to pick up new skills. [TanStack Intent](https://tanstack.com/intent) also finds these skills.

- [#4209](https://github.com/reactive/data-client/pull/4209) [`b4899d0`](https://github.com/reactive/data-client/commit/b4899d05731ad672cf17432ba603008a8c888169) Thanks [@renovate](https://github.com/apps/renovate)! - Support `@babel/runtime` 8

  Apps on Babel 8 now share their `@babel/runtime` with Data Client instead of installing a second copy. Apps on Babel 7 keep working unchanged.

- [#4103](https://github.com/reactive/data-client/pull/4103) [`f343f9d`](https://github.com/reactive/data-client/commit/f343f9d42a12f3ad763fac96362166d3b3156b69) - Fix `controller.set()` types for Array schemas

  `controller.set([Entity], rows)` and `controller.set(new schema.Array(Entity), rows)` now typecheck. This writes every row in one store update: each row merges with its stored entity, and entities not in `rows` stay. This works with `exactOptionalPropertyTypes` on too.

  Rows are typed by the Entity's fields. The schema holds one Entity, [Union](https://dataclient.io/rest/api/Union) (for mixed types) or [Invalidate](https://dataclient.io/rest/api/Invalidate) (to delete), in an Array or [Values](https://dataclient.io/rest/api/Values) (which takes an object keyed by id).

  Batch `set()` needs `@data-client/rest` (or `endpoint`/`graphql`) from this release, since older Entity classes don't type as `EntityInterface`.

  ```ts
  // Before: TypeScript error on [Ticker], so batches became one set() per row
  for (const row of rows) {
    ctrl.set(Ticker, { product_id: row.product_id }, row);
  }

  // After: one store update
  ctrl.set([Ticker], rows);

  // Mixed Entity types, batch deletes, and rows keyed by id
  const Message = new schema.Union({ ticker: Ticker, trade: Trade }, 'type');
  ctrl.set([Message], messages);
  ctrl.set([new schema.Invalidate(Ticker)], [{ product_id: 'BTC-USD' }]);
  ctrl.set(new schema.Values(Ticker), { 'BTC-USD': row });
  ```

- [#4230](https://github.com/reactive/data-client/pull/4230) [`46f1f24`](https://github.com/reactive/data-client/commit/46f1f24bcb04824805747ed2a1effe7baece337c) - Fix `controller.set()` types for a single [Invalidate](https://dataclient.io/rest/api/Invalidate)

  Deleting one entity with `set()` worked at runtime but failed to typecheck, since `Invalidate` isn't
  [Queryable](https://dataclient.io/rest/api/schema#queryable). Pass the schema and the row to delete; the row is typed
  by the Entity's fields.

  ```ts
  // Before: TypeScript error, so a one-row batch was the workaround
  ctrl.set([new Invalidate(Post)], [{ id: '5' }]);

  // After
  ctrl.set(new Invalidate(Post), { id: '5' });
  ```

  Like batch `set()`, it takes no `args` and no updater function.

- [#4133](https://github.com/reactive/data-client/pull/4133) [`a82758c`](https://github.com/reactive/data-client/commit/a82758cd1998e58d7ad280407db28bd84f5d7b18) - Fix `controller.set()` accepting any value

  Values are now typed by the schema: Entities take their fields, while [Collection](https://dataclient.io/rest/api/Collection)
  and [All](https://dataclient.io/rest/api/All) take a list of rows. [Query](https://dataclient.io/rest/api/Query) takes
  the input of the schema it wraps, not what its `process()` returns. Updater functions must return the same.

  ```ts
  // Before: these all typechecked, then failed or wrote nothing at runtime
  ctrl.set(new schema.All(Todo), 42);
  ctrl.set(TodoResource.getList.schema, 'anything');
  ctrl.set(Todo, { id: '5' }, { id: '5', completed: 'yes' });

  // After: TypeScript errors on the above; these typecheck
  ctrl.set(TodoResource.getList.schema, [{ id: '5', completed: true }]);
  ctrl.set(new schema.All(Todo), [{ id: '5', completed: true }]);
  ```

  When each member declares its discriminator as a literal (like `readonly type = 'post'`), a
  [Union](https://dataclient.io/rest/api/Union) row is checked against the member it selects. Only
  declared fields are accepted, so a key read by a `schemaAttribute` function must be declared on each member.

  ```ts
  const Feed = new schema.Union({ post: Post, comment: Comment }, 'type');
  // TypeScript error: commentBody is a Comment field, not a Post field
  ctrl.set(
    Feed,
    { id: '1', type: 'post' },
    { type: 'post', commentBody: 'hi' },
  );
  ```

- [#4228](https://github.com/reactive/data-client/pull/4228) [`b55696c`](https://github.com/reactive/data-client/commit/b55696c72ad3e73e0a2f50d3751c7104cd4ad9ee) - Fix TypeScript error passing a `Controller` subclass to `DataProvider` or `DataClientPlugin`

  A plain `class MyController extends Controller` failed to typecheck as the `Controller` option of [DataProvider](https://dataclient.io/docs/api/DataProvider#Controller), Vue's [DataClientPlugin](https://dataclient.io/vue/api/DataClientPlugin#Controller), and the `@data-client/react/redux` `DataProvider`, so the documented example needed a cast. `MockController()` from `@data-client/core/mock` had the same error when wrapping your subclass. These now typecheck, and you can drop the casts.

  ```tsx
  class MyController extends Controller {
    doSomething = () => console.log('hi');
  }

  // Before: TypeScript error, so you had to cast
  <DataProvider Controller={MyController as typeof Controller}>
  app.use(DataClientPlugin, { Controller: MyController as typeof Controller });

  // After
  <DataProvider Controller={MyController}>
  app.use(DataClientPlugin, { Controller: MyController });
  ```

- [#4150](https://github.com/reactive/data-client/pull/4150) [`74e67fa`](https://github.com/reactive/data-client/commit/74e67fa2c4f9f104f5b7a49e877a48e5963e4bd2) - Fix `useCache()` and `useDLE()` returning a truthy `Symbol` for deleted entities

  After an entity was deleted and its refetch failed, `useCache()` and `useDLE()` (React and Vue) returned an internal
  `Symbol` instead of `undefined`. Since a `Symbol` is truthy, "not loaded" checks passed, and code went on to use it as
  the entity:

  ```tsx
  const todo = useCache(TodoResource.get, { id });
  if (!todo) return <TodoPlaceholder />;
  // Before: reached here with a Symbol; todo.title was undefined and todo.title.trim() threw
  // After: the placeholder renders
  return <TodoItem title={todo.title.trim()} />;
  ```

  [Controller.getResponse()](https://dataclient.io/docs/api/Controller#getResponse) now also gives `undefined` there,
  like [Controller.get()](https://dataclient.io/docs/api/Controller#get) already did.

- [#4163](https://github.com/reactive/data-client/pull/4163) [`159c963`](https://github.com/reactive/data-client/commit/159c9633679d95427fe4f626aec341c76e4578f8) - Fix slow updates in development while Redux DevTools is open

  With the [Redux DevTools](https://dataclient.io/docs/getting-started/debugging) extension open, every store update
  stalled the page while DevTools serialized the store: about 20ms with 50 entities, and 200ms with 500. Apps doing
  many `controller.set()` calls, polling, or live updates would stutter in development. Each update now serializes
  40-60x faster, and timestamps still show as readable times like `10:42:07.123 AM`.

- [#4671](https://github.com/reactive/data-client/pull/4671) [`c679e17`](https://github.com/reactive/data-client/commit/c679e1704ae9b0fcfeeb222d4f480de9d3c0a25f) - `ExpiryStatus` works with TypeScript's `isolatedModules`

  Its typings declared a `const enum`, so `ExpiryStatus.Valid` failed to compile with `isolatedModules` (the default in Vite and Next.js apps): `TS2748: Cannot access ambient const enums`. It is now a regular `enum`, matching the object the packages already export at runtime.

  ```ts
  import { ExpiryStatus } from '@data-client/react';

  const { expiryStatus } = ctrl.getResponse(
    IssueResource.get,
    args,
    ctrl.getState(),
  );
  if (expiryStatus === ExpiryStatus.Valid) render(data);
  ```

- [#4227](https://github.com/reactive/data-client/pull/4227) [`47502c6`](https://github.com/reactive/data-client/commit/47502c664df913297fba3e5011a975dfd01c0d8d) - Type FETCH `action.meta.promise` as `Promise`

  Managers can now call `.finally()` and `.catch()` on a FETCH action's `meta.promise` without a TypeScript error. It was always a real `Promise` at runtime, but was typed `PromiseLike`, which only has `.then()`.

  ```ts
  // Before: TypeScript error on .finally(), so both callbacks went to .then()
  const track = () =>
    trackTiming(action.endpoint.name, performance.now() - start);
  action.meta.promise.then(track, track);

  // After
  action.meta.promise
    .finally(() => {
      trackTiming(action.endpoint.name, performance.now() - start);
    })
    // the fetch's caller handles errors; this only observes timing
    .catch(() => {});
  ```

- [#4250](https://github.com/reactive/data-client/pull/4250) [`fc4b015`](https://github.com/reactive/data-client/commit/fc4b015ca0899a2685af881d17f765dce27ffc1a) - Fixture `args` accept readonly tuples

  Fixtures written with `args: [...] as const` now type-check when passed to [MockResolver](https://dataclient.io/docs/api/MockResolver), `renderDataHook()`, Vue's `renderDataCompose()` or `mockInitialState()`. Before, TypeScript rejected them with "The type 'readonly [...]' is 'readonly' and cannot be assigned to the mutable type", so you had to drop `as const` or cast.

  ```ts
  const fixtures = [
    {
      endpoint: TodoResource.getList,
      args: [{ userId: 1 }] as const,
      response: [{ id: 1, title: 'Write tests', userId: 1 }],
    },
  ];

  // Before: type error on `fixtures`. After: works as written
  <MockResolver fixtures={fixtures}>
    <TodoList />
  </MockResolver>;
  ```

- [#4625](https://github.com/reactive/data-client/pull/4625) [`52985a2`](https://github.com/reactive/data-client/commit/52985a22cbc0179d9d9124652a1f2a47727e84b5) - Fix fixtures for [Endpoint](https://dataclient.io/rest/api/Endpoint) never resolving `controller.fetch()`

  With [renderDataHook()](https://dataclient.io/docs/api/renderDataHook) `resolverFixtures` or [MockResolver](https://dataclient.io/docs/api/MockResolver), a fixture or interceptor for a plain `Endpoint` stored its response under another key. `controller.fetch()` never resolved, and hooks never saw the response. Fixtures for `RestEndpoint` were not affected.

  ```ts
  import { Endpoint } from '@data-client/endpoint';
  import { useController } from '@data-client/react';
  import { renderDataHook } from '@data-client/test';

  const getValue = new Endpoint(
    ({ id }: { id: number }) => Promise.resolve({ id }),
    { name: 'getValue' },
  );

  const { controller } = renderDataHook(() => useController(), {
    resolverFixtures: [
      { endpoint: getValue, args: [{ id: 5 }], response: { id: 5 } },
    ],
  });
  // before: never resolved
  await controller.fetch(getValue, { id: 5 });
  ```

- [#4516](https://github.com/reactive/data-client/pull/4516) [`7b5e2bb`](https://github.com/reactive/data-client/commit/7b5e2bb5ef9e79df6c5c2c586ff5cee242c8481e) - [Fixtures](https://dataclient.io/docs/api/Fixtures) honor the fetch's AbortSignal, and `fetchResponse()` interceptors can be async

  Aborting a mocked fetch (with [useCancelling()](https://dataclient.io/docs/api/useCancelling) or an endpoint's `signal`) rejects it with an `AbortError`, as `fetch()` would, instead of resolving later: at once if it was already aborted, as soon as it is aborted during its [delay](https://dataclient.io/docs/api/Fixtures#delay), or when an async `fetchResponse()` that ignored the abort finishes. So tests and mocked demos can show cancellation.

  A [fetchResponse()](https://dataclient.io/docs/api/Fixtures#fetchResponse) interceptor may return a promise, and reads the signal from `init.signal`:

  ```ts
  const slowUpload = {
    endpoint: UploadResource.create,
    async fetchResponse(input, init) {
      await waitForServer(init.signal);
      return { id: 1, done: true };
    },
  };
  ```

- [#4232](https://github.com/reactive/data-client/pull/4232) [`31b1820`](https://github.com/reactive/data-client/commit/31b182033106d5ce44352481577d3c321e39ebe9) - Fix `',' expected` errors on TypeScript 4.0 through 4.4

  Importing `@data-client/react/redux`, `@data-client/react/nextjs` or `@data-client/test` failed to compile on TypeScript before 4.5, even with `skipLibCheck` on, because their declaration files used syntax those versions can't parse. They now compile on TypeScript 4.0 and later.

  ```ts
  import { DataProvider } from '@data-client/react/nextjs';
  import { renderDataHook } from '@data-client/test';

  // Before (TypeScript 4.0 to 4.4):
  //   node_modules/@data-client/react/lib/server/nextjs/DataProvider/DataProvider.d.ts(1,15): error TS1005: ',' expected.
  //   node_modules/@data-client/test/lib/makeRenderDataClient/index.d.ts(3,33): error TS1005: ',' expected.
  // After: no errors
  ```

  `@data-client/vue/test` types now also resolve with `moduleResolution: "node"`.

- [#4122](https://github.com/reactive/data-client/pull/4122) [`b4b502d`](https://github.com/reactive/data-client/commit/b4b502d545aab0cf75bf030f3de4607a2e3ab7dc) - Fix types for TypeScript 4.x when `skipLibCheck` is off

  TypeScript 4.0 through 4.7 no longer report `Cannot find name 'NoInfer'` from `@data-client/endpoint` or `@data-client/normalizr`, and TypeScript 4.0 through 4.9 no longer report `Only named exports may use 'export type'` from `@data-client/normalizr`.

  ```ts
  import { Entity } from '@data-client/endpoint';
  import { normalize } from '@data-client/normalizr';

  // Before (TypeScript 4.7, skipLibCheck: false):
  //   error TS2304: Cannot find name 'NoInfer'.
  //   error TS1383: Only named exports may use 'export type'.
  // After: no errors
  ```

- [#4378](https://github.com/reactive/data-client/pull/4378) [`5b1c7b8`](https://github.com/reactive/data-client/commit/5b1c7b8bd385f87e2d5e91a72dfa9b4d3eb4fd53) - Clear error for a [Manager](https://dataclient.io/docs/api/Manager) without `middleware`

  A Manager must define [middleware](https://dataclient.io/docs/api/Manager#middleware). One without it used to crash
  with `manager.middleware is not a function`; in development it now throws an error naming the Manager and linking to
  the docs.

- [#4460](https://github.com/reactive/data-client/pull/4460) [`7365cd7`](https://github.com/reactive/data-client/commit/7365cd715de8d4e7aec8a478454be529b58b3dee) - Fix a cached parent showing a stale nested entity after it becomes valid

  When a nested entity was `INVALID` (for example, it failed validation) or `null` in the store, the parent it belongs to kept returning the old result even after that entity was valid again. Parents now update as soon as the nested entity does.

- [#4616](https://github.com/reactive/data-client/pull/4616) [`855778f`](https://github.com/reactive/data-client/commit/855778f93c15b746849a56749b4d05c2402f47f4) - Explain skipped optimistic updates in development

  When [getOptimisticResponse()](https://dataclient.io/rest/api/RestEndpoint#getoptimisticresponse) throws, or returns a value its schema can't normalize, the UI waits for the server instead of updating right away. The development console error now starts with `Optimistic update skipped for <endpoint>` and says how to fix the most common cause. It is logged once per mutation (also under React 18 StrictMode), instead of again on every store update until the server responds.

  The most common cause is an Entity without its primary key. Other fields can be left out; they keep their cached values. When the endpoint's arguments don't include the key, read it from the snapshot:

  ```ts
  const updateProfile = new RestEndpoint({
    path: '/users/profile',
    method: 'PATCH',
    body: {} as { firstName: string; bio: string },
    schema: User,
    getOptimisticResponse(snap, body) {
      // before: return body; (no id, so the UI waited for the server)
      const { data: user } = snap.getResponse(getMe);
      if (!user) throw snap.abort;
      return { id: user.id, ...body };
    },
  });
  ```

- [#4437](https://github.com/reactive/data-client/pull/4437) [`ebf3c68`](https://github.com/reactive/data-client/commit/ebf3c6893ed49efd7e1f90b3b7997f8a923ed4b6) - Fix polling losing the schema of endpoints made with `.extend()`

  When [pollFrequency](https://dataclient.io/rest/api/RestEndpoint#pollfrequency) was added with `.extend()`, each poll
  stored its response without normalizing it. Lists read with [useLive()](https://dataclient.io/docs/api/useLive) or
  [useSubscription()](https://dataclient.io/docs/api/useSubscription) then stopped updating from mutations, optimistic
  updates and Collection pushes until the next poll arrived. Polls now keep the endpoint's `schema`, `process()` and other
  options.

  ```ts
  const TodoResource = resource({
    path: '/todos/:id',
    schema: Todo,
    optimistic: true,
  });
  const getTodos = TodoResource.getList.extend({ pollFrequency: 2000 });

  const todos = useLive(getTodos);
  // toggling a todo now re-renders this list right away, not on the next poll
  ctrl.fetch(TodoResource.partialUpdate, { id }, { completed: true });
  ```

- [#4421](https://github.com/reactive/data-client/pull/4421) [`17458fb`](https://github.com/reactive/data-client/commit/17458fb27503c6c93b2b8cc9bff72abe372bfbfa) - Fix the result type of [Controller.fetch()](https://dataclient.io/docs/api/Controller#fetch) when pushing several items at once

  Sending an array to [RestEndpoint.push](https://dataclient.io/rest/api/RestEndpoint#push) or `unshift` resolves the created items as an array, but its type was one item, so reading the array was a TypeScript error while `created.id` compiled and was `undefined` at runtime. It is now typed as an array. A single item, `FormData`, or a body typed `any` still resolves one item. On a polymorphic Collection, each item is typed as one of its entities (like `Todo | Group`), instead of the shape of the entity map.

  ```ts
  // Before: TypeScript error, since the result was typed as one Todo
  // After: an array of the created Todos
  const [milk, dog] = await ctrl.fetch(TodoResource.getList.push, [
    { title: 'Buy milk' },
    { title: 'Walk dog' },
  ]);
  ```

  This applies to any endpoint whose schema adds to a Collection (like `Collection.push`) and whose body can be a list, including the deprecated `resource().create`.

  [ctrl.set()](https://dataclient.io/docs/api/Controller#set) with [Collection.push](https://dataclient.io/rest/api/Collection#push) or `unshift` now takes the Collection's args, which pick the lists it adds to, and accepts a list of items as well as one. Before, it took the Entity's fields, so args that matched no list compiled and silently added nothing. An updater function (`previous => value`) is now a TypeScript error there, since adders have no previous value and it never ran. Called without args, the default filter now adds only to lists with no filter keys, instead of throwing and dropping the write when a filtered list exists.

  ```ts
  const TodoResource = resource({
    path: '/groups/:group/todos/:id',
    schema: Todo,
  });

  // Before: TypeScript error, though this adds the todo to group five's lists
  // After: compiles
  ctrl.set(TodoResource.getList.schema.push, { group: 'five' }, todo);
  ```

- [#4677](https://github.com/reactive/data-client/pull/4677) [`80d3198`](https://github.com/reactive/data-client/commit/80d319803b602e11d85cdf2342a36e2b89adc993) - Fix an item showing twice when a list fetch starts in the same millisecond as a create

  When the list fetch started after the create and its response already had the new item, the create's [push](https://dataclient.io/rest/api/Collection#push) or [unshift](https://dataclient.io/rest/api/Collection#unshift) added it again. React then warned about duplicate keys and could render rows in the wrong place. Now the item shows once.

  Also fixed for requests in the same millisecond: a response to a fetch started just before [`resetEntireStore()`](https://dataclient.io/docs/api/Controller#resetEntireStore) is dropped, and two optimistic creates to one endpoint settle separately.

  Tests that freeze time can now see `meta.fetchedAt` a fraction of a millisecond above `Date.now()`: every fetch, set and reset at the same frozen time moves it up by 1/1024 ms, even across tests. Compare with the action's own `meta.fetchedAt` instead.

  Custom Managers should pass the fetch action's `meta.fetchedAt` to [`controller.resolve()`](https://dataclient.io/docs/api/Controller#resolve), as documented. A `fetchedAt: Date.now()` passed in the same millisecond as a reset is now dropped.

- [#4642](https://github.com/reactive/data-client/pull/4642) [`b35069e`](https://github.com/reactive/data-client/commit/b35069efbd32edc5eb07a52a6ab72bac8d29d189) - Fix `data-client-skills` links under pnpm breaking when Data Client upgrades

  Links to the skills from `@data-client/core` and `@data-client/endpoint` now lead through the package you depend on, like `node_modules/@data-client/react/../core`, so they keep working after an upgrade. Run it again to update links an earlier version made.

- [#4644](https://github.com/reactive/data-client/pull/4644) [`4114368`](https://github.com/reactive/data-client/commit/4114368be44b34cdf0fa717d2739f6f11b7e4509) - Link upgrade skills only with `data-client-skills --upgrade`

  A new app no longer gets the v0.18 and path-to-regexp v8 migration skills, which only apply when upgrading from an older version. When you upgrade, link them too, and run it again without `--upgrade` once you're done to remove them:

  ```bash
  npx --no data-client-skills --upgrade
  ```

  The command now stops with a usage line on any other option, instead of ignoring it.

- [#4645](https://github.com/reactive/data-client/pull/4645) [`366770c`](https://github.com/reactive/data-client/commit/366770cabd69bf4db293cd7c376e2073aa1044f6) - Fix `data-client-skills` linking skills inside a workspace package instead of the workspace root

  Agents started at the root of a monorepo load the root's skills at startup, but a package's nested skills only once they work on its files. Running `npx --no data-client-skills` in `apps/web` of a workspace now links the skills in the root's `.agents/skills`, and in `apps/web` only the skills it installs at a different version than the root, under Yarn Plug'n'Play too. Workspace patterns with `{a,b}` groups now match, as npm reads them. For an app in a subfolder of a repo without workspaces, it says to start the agent in the app's folder.

- [#4641](https://github.com/reactive/data-client/pull/4641) [`9efcd4f`](https://github.com/reactive/data-client/commit/9efcd4f13b7e3806c1bf99825972243da1bfaf49) - Fix `yarn data-client-skills` leaving broken skill links in Yarn Plug'n'Play apps

  It now copies the skills into `.agents/skills`, so your agent can read them. Run it again to replace links an earlier version made.

- [#4019](https://github.com/reactive/data-client/pull/4019) [`aa15f29`](https://github.com/reactive/data-client/commit/aa15f29f6b0a3b4ae655e2d114a419a3fc94ac7e) Thanks [@renovate](https://github.com/apps/renovate)! - Fix TypeScript 7 module resolution for package exports

  TypeScript 7 requires a `types` condition in `package.json` `exports`. Without it, imports resolved to runtime entrypoints like `node.mjs` and lost declaration files.

- [#4614](https://github.com/reactive/data-client/pull/4614) [`378f26d`](https://github.com/reactive/data-client/commit/378f26dcdfa90b49a512c3c9b8f2e0f0df5155d8) - Fix `useLoading()` when calls overlap

  In [React](https://dataclient.io/docs/api/useLoading) and [Vue](https://dataclient.io/vue/api/useLoading), `loading` and `error` now follow the latest call. Before, an earlier call that settled later could set `error` after the latest call succeeded, or set `loading` to `false` while the latest call was still pending.

- [#4661](https://github.com/reactive/data-client/pull/4661) [`719ab07`](https://github.com/reactive/data-client/commit/719ab07a164f224ae9bf73d926f808b7bdbd9430) - [useQuery()](https://dataclient.io/docs/api/useQuery) accepts `null` to skip the query, like the other hooks

  It returns `undefined` until you pass real args. This already worked at runtime; now TypeScript accepts it.

  ```ts
  const todo = useQuery(Todo, id ? { id } : null);
  ```

  [Controller.get()](https://dataclient.io/docs/api/Controller#get), `Controller.getQueryMeta()` and their [Snapshot](https://dataclient.io/docs/api/Snapshot) versions accept `null` the same way.

- [#4193](https://github.com/reactive/data-client/pull/4193) [`3e45adc`](https://github.com/reactive/data-client/commit/3e45adc831ead1923f0590d8b6ee316655610d69) - `createDataClient()` and `ProvidedDataClient` are deprecated

  They only exist to implement [DataClientPlugin](https://dataclient.io/vue/api/DataClientPlugin) and will stop being
  exported in a future release. Nothing changes at runtime. If you call `createDataClient()` directly, install the
  plugin instead and read the controller with [useController()](https://dataclient.io/vue/api/useController).

  ```ts title="main.ts"
  import { DataClientPlugin } from '@data-client/vue';

  app.use(DataClientPlugin, { managers, initialState });
  ```

- [#4148](https://github.com/reactive/data-client/pull/4148) [`c5e95d4`](https://github.com/reactive/data-client/commit/c5e95d46a8d68ef04ccbcdc7bf90f663357a8530) - `DataClientPlugin` garbage collects by default

  Previously, unused data was only removed from the store if you passed a `gcPolicy` yourself. It now defaults
  to `new GCPolicy()`, matching `DataProvider` in `@data-client/react`, so you can drop the option unless you
  customize it.

  Before

  ```ts
  import { DataClientPlugin, GCPolicy } from '@data-client/vue';

  app.use(DataClientPlugin, { gcPolicy: new GCPolicy() });
  ```

  After

  ```ts
  import { DataClientPlugin } from '@data-client/vue';

  app.use(DataClientPlugin);
  ```

- [#4221](https://github.com/reactive/data-client/pull/4221) [`76a50c8`](https://github.com/reactive/data-client/commit/76a50c853d863140122cecbeb141fb278853849d) - `waitForNextUpdate()` from `renderDataCompose()` is deprecated

  It gives up silently after 1 second, so a test could pass while the composable was still suspended. When the Promise
  had already resolved, it waited the full second for nothing, and under `jest.useFakeTimers()` it could hang. Await the
  result directly instead, and use `allSettled()` after changing props or calling the controller.

  `allSettled()` from `renderDataCompose()` and `mountDataClient()` now also waits for fetches that a prop change starts,
  and for the component to re-render, so you no longer need `nextTick()` around it. It also waits on a `NetworkManager`
  you pass in `managers`, instead of returning right away.

  #### Before

  ```ts
  import { reactive } from 'vue';

  const props = reactive({ id: 5 });
  const { result, waitForNextUpdate } = await renderDataCompose(
    (props: { id: number }) =>
      useSuspense(ArticleResource.get, () => ({ id: props.id })),
    { props, resolverFixtures },
  );
  await waitForNextUpdate();
  const article = await result;

  props.id = 6;
  await waitForNextUpdate();
  ```

  #### After

  ```ts
  import { reactive } from 'vue';

  const props = reactive({ id: 5 });
  const { result, allSettled } = await renderDataCompose(
    (props: { id: number }) =>
      useSuspense(ArticleResource.get, () => ({ id: props.id })),
    { props, resolverFixtures },
  );
  const article = await result;

  props.id = 6;
  await allSettled();
  ```

- [#4142](https://github.com/reactive/data-client/pull/4142) [`f5cc51b`](https://github.com/reactive/data-client/commit/f5cc51b2f77230f64ab24d91eca0072521a24ded) - Fix `useDLE()` and `useCache()` dropping expired `invalidIfStale` data on unrelated store updates

  After an `invalidIfStale` response expired, any unrelated store update switched these composables to empty data, and
  `useDLE()` stayed `loading` without starting a fetch. Expiry is now only re-checked when the response's expiry, the
  arguments, or a reset changes, matching `@data-client/react`.

  The `vue` peer dependency is now `^3.4.0`.

  ```ts
  const { data, loading } = useDLE(ArticleResource.get, { id: 5 });
  // ...after the response's dataExpiryLength passes
  await ctrl.setResponse(UserResource.get, { id: 1 }, user);
  // Before: loading.value === true, data.value === undefined, and no fetch starts
  // After: loading.value === false, data.value is still the article
  ```

- [#4143](https://github.com/reactive/data-client/pull/4143) [`743d8e3`](https://github.com/reactive/data-client/commit/743d8e3dcc5e69a0725616a3ffe2568dee5727e9) - Export `GCPolicy` from `@data-client/vue`

  ```ts
  // Before
  import { GCPolicy } from '@data-client/core';
  // After
  import { GCPolicy } from '@data-client/vue';

  app.use(DataClientPlugin, {
    gcPolicy: new GCPolicy({ intervalMS: 60 * 1000 * 10 }),
  });
  ```

- [#4115](https://github.com/reactive/data-client/pull/4115) [`e350950`](https://github.com/reactive/data-client/commit/e35095045ade70f8151202b357beef2a38ff8272) - Fix getter function arguments in Vue composables

  `useSuspense`, `useLive`, `useCache`, `useDLE`, `useFetch`, `useQuery` and `useSubscription`
  were typed to accept getter functions as arguments, but only resolved refs at runtime. Getters
  now work and are tracked reactively, just like refs and `computed`.

  ```ts
  const props = defineProps<{ id: number }>();

  // Before: getter was passed to the endpoint as-is
  // After: re-fetches when props.id changes
  const article = await useSuspense(ArticleResource.get, () => ({
    id: props.id,
  }));
  ```

- [#4270](https://github.com/reactive/data-client/pull/4270) [`1d693c6`](https://github.com/reactive/data-client/commit/1d693c6e26aa3774636844e5731c78ec9eabe86b) - Add `__INTERNAL__` export matching `@data-client/react`'s

  Tooling built on `@data-client/vue` can now use `createReducer`, `initialState` and friends without adding `@data-client/core` as a direct dependency.

- [#4146](https://github.com/reactive/data-client/pull/4146) [`a8da8c7`](https://github.com/reactive/data-client/commit/a8da8c725de0097aff8fa9bab2f0db8ccfe7047c) - Fix `app.use(DataClientPlugin)` throwing `app.onUnmount is not a function` on Vue versions before 3.5

  ```ts
  const app = createApp(App);
  // Before (Vue < 3.5): TypeError: app.onUnmount is not a function
  // After: installs, and stops the DataClient when the app unmounts
  app.use(DataClientPlugin);
  ```

- [#4134](https://github.com/reactive/data-client/pull/4134) [`bd419cd`](https://github.com/reactive/data-client/commit/bd419cde7897f240440475adf942c64e6418307c) - Fix `useSuspense()`, `useDLE()` and `useFetch()` refetching stale data on every store update

  Once data was stale, any store update (such as `controller.set()`) made these composables refetch, so the server
  response could overwrite the change. They now only refetch when the data's expiry, the arguments, or a reset changes,
  matching `@data-client/react`.

  ```ts
  const article = await useSuspense(ArticleResource.get, { id: 5 });
  // ...after the response's dataExpiryLength passes
  await ctrl.set(Article, { id: 5 }, { id: 5, title: 'edited' });
  // Before: triggers a refetch that reverts title to the server value
  // After: title stays 'edited'
  ```

- [#4135](https://github.com/reactive/data-client/pull/4135) [`f03332e`](https://github.com/reactive/data-client/commit/f03332ea9a4e3b24dc1554cb3a4ff2ebc1b117ad) - Fix `useSuspense()` and `useLive()` fetch errors after arguments change being unhandled

  When ref or computed arguments changed and the new fetch failed, the error became an unhandled promise rejection
  and the result became `undefined`. Reading the result now throws the error, like the first load does, so it reaches
  `onErrorCaptured()`.

  ```ts
  const props = defineProps<{ id: number }>();
  const todo = await useSuspense(
    TodoResource.get,
    computed(() => ({ id: props.id })),
  );
  // Before: a failed fetch for a new id was an unhandled rejection; todo.value became undefined
  // After: reading todo.value throws the fetch error, caught by onErrorCaptured()
  ```

- [#4131](https://github.com/reactive/data-client/pull/4131) [`84b6766`](https://github.com/reactive/data-client/commit/84b67665f547bd52e7dc207af9ba768821041fac) - Fix `useSuspense()` and `useLive()` returning `undefined` while new arguments load

  When ref or computed arguments changed to data not yet in the store, the result became `undefined` until the
  new fetch resolved, crashing templates like `{{ todo.title }}`. It now keeps the previous data until the new data arrives.

  ```ts
  const props = defineProps<{ id: number }>();
  const todo = await useSuspense(
    TodoResource.get,
    computed(() => ({ id: props.id })),
  );
  // Before: todo.value was undefined while the new id loaded
  // After: todo.value keeps the previous todo until the new one arrives
  ```

- [#4169](https://github.com/reactive/data-client/pull/4169) [`341e17c`](https://github.com/reactive/data-client/commit/341e17c087105b7cccd1609ad3df2cb15e10f1dc) - Fix Vue `useSuspense()` suspending on stale data instead of showing it while it refetches

  When a component mounted with cached data that was past its `dataExpiryLength` but still valid, `await useSuspense()`
  waited for the refetch, so users saw the `<Suspense>` fallback instead of the data already on hand. Now, like React,
  it renders the stale data right away and updates once the refetch resolves. Data that is missing, invalidated, or
  [invalidIfStale](https://dataclient.io/rest/api/Endpoint#invalidifstale) still waits for the fetch.

- [#4617](https://github.com/reactive/data-client/pull/4617) [`a81df72`](https://github.com/reactive/data-client/commit/a81df72907e7fd84e25a233121a9a2b72ec0d819) - Fix `@data-client/vue/test` in Jest and Node

  `require('@data-client/vue/test')` (Jest's default) threw `Cannot find module '.../dist/test/index.js'`.
  Node's `import` loaded the main `@data-client/vue` entry instead, so `mountDataClient`, `renderDataCompose`
  and `MockPlugin` were `undefined`. Both now load the test utilities, and they share the main entry's plugin,
  so composables in the mounted component get the mock controller.

  ```ts
  import { mountDataClient } from '@data-client/vue/test';

  const { wrapper, controller } = mountDataClient(TodoList, {
    initialFixtures: [
      { endpoint: TodoResource.getList, args: [], response: todos },
    ],
  });
  ```

- [#4150](https://github.com/reactive/data-client/pull/4150) [`74e67fa`](https://github.com/reactive/data-client/commit/74e67fa2c4f9f104f5b7a49e877a48e5963e4bd2) - Vue `useFetch()` keeps its response from being garbage collected while mounted, like React `useFetch()` and Vue `useSuspense()`

- [#4114](https://github.com/reactive/data-client/pull/4114) [`7c24b70`](https://github.com/reactive/data-client/commit/7c24b706360208e167aff5d576ad679f7e8e2138) - Fix [useFetch()](https://dataclient.io/docs/api/useFetch) return type to be a read-only `Ref`

  `useFetch()` returns a read-only `Ref` holding the fetch promise, but was typed as returning the promise directly.

  ```ts
  const promise = useFetch(PostResource.get, { id });
  // Before: promise.resolved typechecked, but was always undefined at runtime
  // After:
  if (!promise.value.resolved) {
    // fetch is in-flight
  }
  ```

- Updated dependencies [[`6855822`](https://github.com/reactive/data-client/commit/6855822af2adcb024495a2394bcb7ce7bf7918ac), [`b475613`](https://github.com/reactive/data-client/commit/b4756135b70e4fb79e9146114a1266b4f7b4a4cb), [`b4899d0`](https://github.com/reactive/data-client/commit/b4899d05731ad672cf17432ba603008a8c888169), [`f343f9d`](https://github.com/reactive/data-client/commit/f343f9d42a12f3ad763fac96362166d3b3156b69), [`46f1f24`](https://github.com/reactive/data-client/commit/46f1f24bcb04824805747ed2a1effe7baece337c), [`a82758c`](https://github.com/reactive/data-client/commit/a82758cd1998e58d7ad280407db28bd84f5d7b18), [`b55696c`](https://github.com/reactive/data-client/commit/b55696c72ad3e73e0a2f50d3751c7104cd4ad9ee), [`c3b8c54`](https://github.com/reactive/data-client/commit/c3b8c54bc3062cf082e67c215310cb98b3a03078), [`b1d40fd`](https://github.com/reactive/data-client/commit/b1d40fd80c9aa292f5cdbce9b573e7749d889069), [`74e67fa`](https://github.com/reactive/data-client/commit/74e67fa2c4f9f104f5b7a49e877a48e5963e4bd2), [`a32740d`](https://github.com/reactive/data-client/commit/a32740d14de86b7006ccc497484dd52c0bc54c23), [`159c963`](https://github.com/reactive/data-client/commit/159c9633679d95427fe4f626aec341c76e4578f8), [`4549122`](https://github.com/reactive/data-client/commit/4549122004244990a564781a61145ae9ea98370e), [`c679e17`](https://github.com/reactive/data-client/commit/c679e1704ae9b0fcfeeb222d4f480de9d3c0a25f), [`a5b78e2`](https://github.com/reactive/data-client/commit/a5b78e2f8ac1422de6fb2fc629a0cb1e61349b64), [`47502c6`](https://github.com/reactive/data-client/commit/47502c664df913297fba3e5011a975dfd01c0d8d), [`43d4048`](https://github.com/reactive/data-client/commit/43d4048ab4b240554dc1f6d246a8a53a37866751), [`fc4b015`](https://github.com/reactive/data-client/commit/fc4b015ca0899a2685af881d17f765dce27ffc1a), [`52985a2`](https://github.com/reactive/data-client/commit/52985a22cbc0179d9d9124652a1f2a47727e84b5), [`7b5e2bb`](https://github.com/reactive/data-client/commit/7b5e2bb5ef9e79df6c5c2c586ff5cee242c8481e), [`33d98f2`](https://github.com/reactive/data-client/commit/33d98f2637172ecda58364bd92ffcec76e656629), [`6855822`](https://github.com/reactive/data-client/commit/6855822af2adcb024495a2394bcb7ce7bf7918ac), [`31f3ddb`](https://github.com/reactive/data-client/commit/31f3ddbc178ade2a7f59f7029a54c416df70e003), [`5b1c7b8`](https://github.com/reactive/data-client/commit/5b1c7b8bd385f87e2d5e91a72dfa9b4d3eb4fd53), [`433dcfb`](https://github.com/reactive/data-client/commit/433dcfbe620e4fc4b5257e3b11f520d68fd7e915), [`7365cd7`](https://github.com/reactive/data-client/commit/7365cd715de8d4e7aec8a478454be529b58b3dee), [`33d98f2`](https://github.com/reactive/data-client/commit/33d98f2637172ecda58364bd92ffcec76e656629), [`855778f`](https://github.com/reactive/data-client/commit/855778f93c15b746849a56749b4d05c2402f47f4), [`ebf3c68`](https://github.com/reactive/data-client/commit/ebf3c6893ed49efd7e1f90b3b7997f8a923ed4b6), [`17458fb`](https://github.com/reactive/data-client/commit/17458fb27503c6c93b2b8cc9bff72abe372bfbfa), [`80d3198`](https://github.com/reactive/data-client/commit/80d319803b602e11d85cdf2342a36e2b89adc993), [`366770c`](https://github.com/reactive/data-client/commit/366770cabd69bf4db293cd7c376e2073aa1044f6), [`f83b756`](https://github.com/reactive/data-client/commit/f83b756f0331a1c89a2f5769463f8eff9108bf2d), [`aa15f29`](https://github.com/reactive/data-client/commit/aa15f29f6b0a3b4ae655e2d114a419a3fc94ac7e), [`719ab07`](https://github.com/reactive/data-client/commit/719ab07a164f224ae9bf73d926f808b7bdbd9430)]:
  - @data-client/core@0.19.0

## 0.18.1

### Patch Changes

- [#3960](https://github.com/reactive/data-client/pull/3960) [`dfa657e`](https://github.com/reactive/data-client/commit/dfa657eb419641845bc7c39abe52189905773190) - Endpoints that resolve to falsy values (`''`, `0`, `false`, or `null`) no longer trigger infinite refetches.

- Updated dependencies [[`dfa657e`](https://github.com/reactive/data-client/commit/dfa657eb419641845bc7c39abe52189905773190)]:
  - @data-client/core@0.18.1

## 0.18.0

### Minor Changes

- [#3931](https://github.com/reactive/data-client/pull/3931) [`959465a`](https://github.com/reactive/data-client/commit/959465a064db687176e483932987b083f19718eb) - Allow one `Collection` schema to be used both top-level and nested.

  Before:

  ```ts
  const getTodos = new Collection([Todo], { argsKey });
  const userTodos = new Collection([Todo], { nestKey });
  ```

  After:

  ```ts
  const userTodos = new Collection([Todo], { argsKey, nestKey });
  ```

- [#3887](https://github.com/reactive/data-client/pull/3887) [`84078d7`](https://github.com/reactive/data-client/commit/84078d7d36bf5cf0fd16a479ce16c48c5d804f32) - **BREAKING**: `Schema.denormalize()` is now `(input, delegate)` instead
  of the previous `(input, args, unvisit)` 3-parameter signature.

  ```ts
  // before
  denormalize(input, args, unvisit) {
    return unvisit(this.schema, input);
  }

  // after
  denormalize(input, delegate) {
    return delegate.unvisit(this.schema, input);
  }
  ```

  The new [`IDenormalizeDelegate`](https://dataclient.io/rest/api/SchemaSimple)
  exposes `unvisit`, `args`, and a new `argsKey(fn)` helper that registers
  a memoization dimension when output varies with endpoint args. Reading
  `delegate.args` directly does _not_ contribute to cache invalidation —
  schemas that branch on args must call `argsKey`. The `fn` reference
  doubles as the cache path key, so it must be **referentially stable**
  — define it on the instance or at module scope, not inline per call:

  ```ts
  class LensSchema {
    constructor({ lens }) {
      this.lensSelector = lens; // stable reference across calls
    }
    denormalize(input, delegate) {
      const portfolio = delegate.argsKey(this.lensSelector);
      return this.lookup(input, portfolio);
    }
  }
  ```

  All built-in schemas (`Array`, `Object`, `Values`, `Union`, `Query`,
  `Invalidate`, `Lazy`, `Collection`) have been updated. Custom schemas
  implementing `SchemaSimple` must update their `denormalize` signature.

  `Schema.normalize()` and the `visit()` callback also gain an optional
  trailing `parentEntity` argument tracking the nearest enclosing
  entity-like schema. This is additive — existing schemas don't need
  changes unless they want to use it.

- [#3887](https://github.com/reactive/data-client/pull/3887) [`84078d7`](https://github.com/reactive/data-client/commit/84078d7d36bf5cf0fd16a479ce16c48c5d804f32) - Add [Scalar](https://dataclient.io/rest/api/Scalar) schema for lens-dependent entity fields.

  `Scalar` models entity fields whose values vary by a runtime "lens" (such as the
  selected portfolio, currency, or locale). Multiple components can render the
  same entity through different lenses simultaneously — each sees the correct
  values without the entity itself ever being mutated. Lens-dependent values are
  stored in a separate cell table and joined at denormalize time from endpoint
  args.

  New exports: `Scalar`, `schema.Scalar`.

  A single `Scalar` instance can serve both as an `Entity.schema` field (parent
  entity inferred from the visit) and standalone — inside `Values(Scalar)`,
  `[Scalar]`, or `Collection([Scalar])` — for cheap column-only refreshes
  (entity bound explicitly via `entity`). Cell pks are derived from the map key
  or via `Scalar.entityPk()`, which defaults to `Entity.pk()` so custom and
  composite primary keys work with no override:

  ```ts
  import { Collection, Entity, RestEndpoint, Scalar } from '@data-client/rest';

  class Company extends Entity {
    id = '';
    price = 0;
    pct_equity = 0;
    shares = 0;
  }
  const PortfolioScalar = new Scalar({
    lens: args => args[0]?.portfolio,
    key: 'portfolio',
    entity: Company,
  });
  Company.schema = {
    pct_equity: PortfolioScalar,
    shares: PortfolioScalar,
  };

  // Full load — Company rows + scalar cells for the current portfolio
  export const getCompanies = new RestEndpoint({
    path: '/companies',
    searchParams: {} as { portfolio: string },
    schema: new Collection([Company], { argsKey: () => ({}) }),
  });
  // Lens-only refresh — writes to the same Scalar(portfolio) cell table
  export const getPortfolioColumns = new RestEndpoint({
    path: '/companies/columns',
    searchParams: {} as { portfolio: string },
    schema: new Collection([PortfolioScalar], {
      argsKey: ({ portfolio }) => ({ portfolio }),
    }),
  });
  ```

  `useSuspense(getCompanies, { portfolio: 'A' })` and
  `useSuspense(getCompanies, { portfolio: 'B' })` resolve to different
  `pct_equity` / `shares` while sharing the same `Company` row.

  `Scalar.queryKey` enumerates cells in its table for the current lens, so
  endpoints that use `Scalar` directly as their top-level schema reconstruct
  from cache without a network round-trip once the cells are present.

### Patch Changes

- Updated dependencies [[`959465a`](https://github.com/reactive/data-client/commit/959465a064db687176e483932987b083f19718eb), [`84078d7`](https://github.com/reactive/data-client/commit/84078d7d36bf5cf0fd16a479ce16c48c5d804f32), [`6e8e499`](https://github.com/reactive/data-client/commit/6e8e499441741b58ad35127b517e8d83fc7a58fd), [`84078d7`](https://github.com/reactive/data-client/commit/84078d7d36bf5cf0fd16a479ce16c48c5d804f32)]:
  - @data-client/core@0.18.0

## 0.16.1

### Patch Changes

- [`fd64b41`](https://github.com/reactive/data-client/commit/fd64b41a9de266af51708622ea8991060fd788a5) - Include `@data-client/normalizr@0.16.6` performance improvements:
  - [#3875](https://github.com/reactive/data-client/pull/3875) [`467a5f6`](https://github.com/reactive/data-client/commit/467a5f6f9d4cdaf0927fa7e22520c5d2c1462ff5) - Fix deepClone to only copy own properties

    `deepClone` in the immutable store path now uses `Object.keys()` instead of `for...in`, preventing inherited properties from being copied into cloned state.

  - [#3877](https://github.com/reactive/data-client/pull/3877) [`e9e96f1`](https://github.com/reactive/data-client/commit/e9e96f1751895c17e046461a1c38bb4bb093c141) - Replace megamorphic computed dispatch in getDependency with switch

    `getDependency` used `delegate[array[index]](...spread)` which creates a temporary array, a computed property lookup, and a spread call on every invocation — a megamorphic pattern that prevents V8 from inlining or type-specializing the call site. Replaced with a `switch` on `path.length` for monomorphic dispatch.

  - [#3876](https://github.com/reactive/data-client/pull/3876) [`7d28629`](https://github.com/reactive/data-client/commit/7d28629d07f6cade43e36f3cf1956f175f98d84f) - Improve denormalization performance by pre-allocating the dependency tracking slot

    Replace `Array.prototype.unshift()` in `GlobalCache.getResults()` with a pre-allocated slot at index 0, avoiding O(n) element shifting on every cache-miss denormalization.

  - [#3884](https://github.com/reactive/data-client/pull/3884) [`7df6a49`](https://github.com/reactive/data-client/commit/7df6a49ee9fcdac10f9f24ec48c4df0931efa0b0) - Move entity table POJO clone from getNewEntities to setEntity

    Lazy-clone entity and meta tables on first write per entity type instead of eagerly in getNewEntities. This keeps getNewEntities as a pure Map operation, eliminating its V8 Maglev bailout ("Insufficient type feedback for generic named access" on `this.entities`).

  - [#3878](https://github.com/reactive/data-client/pull/3878) [`98a7831`](https://github.com/reactive/data-client/commit/98a78318770feaa8433708693bec90b81cbcb1b2) - Avoid hidden class mutation in normalize() return object

    The normalize result object was constructed with `result: '' as any` then mutated via `ret.result = visit(...)`, causing a V8 hidden class transition when the property type changed from string to the actual result type. Restructured to compute the result first and construct the final object in a single step.

- Updated dependencies [[`fd64b41`](https://github.com/reactive/data-client/commit/fd64b41a9de266af51708622ea8991060fd788a5)]:
  - @data-client/core@0.16.7

## 0.16.0

### Minor Changes

- [#3752](https://github.com/reactive/data-client/pull/3752) [`3c3bfe8`](https://github.com/reactive/data-client/commit/3c3bfe81ff0c3a786d6804a61f9e7a4362947dcb) - BREAKING CHANGE: [useFetch()](/docs/api/useFetch) always returns a stable promise with a `.resolved` property, even when data is already cached.

  #### before

  ```tsx
  const promise = useFetch(MyResource.get, { id });
  if (promise) {
    // fetch was triggered
  }
  ```

  #### after

  ```tsx
  const promise = useFetch(MyResource.get, { id });
  if (!promise.resolved) {
    // fetch is in-flight
  }
  use(promise); // works with React.use()
  ```

### Patch Changes

- [#3753](https://github.com/reactive/data-client/pull/3753) [`e54c9b6`](https://github.com/reactive/data-client/commit/e54c9b6e6a48939263f41496a90387ee614d35f5) - Add `globalThis.__DC_CONTROLLERS__` Map in dev mode for programmatic store access from browser DevTools MCP, React Native debuggers, and other development tooling.

  Each [DataProvider](/docs/api/DataProvider) registers its [Controller](/docs/api/Controller) keyed by the devtools connection name, supporting multiple providers on the same page.

- [#3823](https://github.com/reactive/data-client/pull/3823) [`869f28f`](https://github.com/reactive/data-client/commit/869f28fc651ca5e8b0f935089fc0b8d8ce8585cb) - Fix stack overflow during denormalization of large bidirectional entity graphs.

  Add entity depth limit (64) to prevent `RangeError: Maximum call stack size exceeded`
  when denormalizing cross-type chains with thousands of unique entities
  (e.g., Department → Building → Department → ...). Entities beyond the depth limit
  are returned with unresolved ids instead of fully denormalized nested objects.

  The limit can be configured per-Entity with [`static maxEntityDepth`](/rest/api/Entity#maxEntityDepth):

  ```ts
  class Department extends Entity {
    static maxEntityDepth = 16;
  }
  ```

- Updated dependencies [[`e54c9b6`](https://github.com/reactive/data-client/commit/e54c9b6e6a48939263f41496a90387ee614d35f5), [`869f28f`](https://github.com/reactive/data-client/commit/869f28fc651ca5e8b0f935089fc0b8d8ce8585cb), [`0e0ff1a`](https://github.com/reactive/data-client/commit/0e0ff1ab49b1a58477b07dba3dfc73df6d4af3f5)]:
  - @data-client/core@0.16.0

## 0.15.4

### Patch Changes

- [#3738](https://github.com/reactive/data-client/pull/3738) [`4425a37`](https://github.com/reactive/data-client/commit/4425a371484d3eaed66240ea8c9c1c8874e220f1) - Optimistic updates support FormData

- Updated dependencies [[`4425a37`](https://github.com/reactive/data-client/commit/4425a371484d3eaed66240ea8c9c1c8874e220f1)]:
  - @data-client/core@0.15.7

## 0.15.3

### Patch Changes

- [`ad501b6`](https://github.com/reactive/data-client/commit/ad501b62ec231ff771da05d32053934960c8800c) - Add skill reference to readme

## 0.15.2

### Patch Changes

- [#3703](https://github.com/reactive/data-client/pull/3703) [`4fe8779`](https://github.com/reactive/data-client/commit/4fe8779706cb14d9018b3375d07b486a758ccb57) Thanks [@ntucker](https://github.com/ntucker)! - Improve normalize/denormalize performance 10-15%
  - Replace `Object.keys().forEach()` with indexed for loops
  - Replace `reduce()` with spreading to direct object mutation
  - Cache getter results to avoid repeated property lookups
  - Centralize arg extraction with pre-allocated loop
  - Eliminate Map double-get pattern

  #### Microbenchmark Results

  | #   | Optimization                 | Before            | After             | Improvement      |
  | --- | ---------------------------- | ----------------- | ----------------- | ---------------- |
  | 1   | **forEach → forLoop**        | 7,164 ops/sec     | 7,331 ops/sec     | **+2.3%**        |
  | 2   | **reduce+spread → mutation** | 912 ops/sec       | 7,468 ops/sec     | **+719% (8.2x)** |
  | 3   | **getter repeated → cached** | 1,652,211 ops/sec | 4,426,994 ops/sec | **+168% (2.7x)** |
  | 4   | **slice+map → indexed**      | 33,221 ops/sec    | 54,701 ops/sec    | **+65% (1.65x)** |
  | 5   | **Map double-get → single**  | 23,046 ops/sec    | 23,285 ops/sec    | **+1%**          |

  #### Impact Summary by Codepath

  | Codepath                                   | Optimizations Applied | Expected Improvement |
  | ------------------------------------------ | --------------------- | -------------------- |
  | **normalize** (setResponse)                | 1, 2, 4               | 10-15%               |
  | **denormalize** (getResponse)              | 1, 2, 4               | 10-15%               |
  | **Controller queries** (get, getQueryMeta) | 5, 6                  | 5-10%                |

- [`09056b0`](https://github.com/reactive/data-client/commit/09056b0adf1375e0aa17df6c1db6f73f721c518f) Thanks [@ntucker](https://github.com/ntucker)! - Simplify endpoint.update() error message

- Updated dependencies [[`4fe8779`](https://github.com/reactive/data-client/commit/4fe8779706cb14d9018b3375d07b486a758ccb57), [`09056b0`](https://github.com/reactive/data-client/commit/09056b0adf1375e0aa17df6c1db6f73f721c518f)]:
  - @data-client/core@0.15.4

## 0.15.1

### Patch Changes

- [`ed4ec6d`](https://github.com/reactive/data-client/commit/ed4ec6dc516ac9e3977de7ec9018bff962626133) Thanks [@ntucker](https://github.com/ntucker)! - Fix image links in package README

- Updated dependencies [[`bf3ac79`](https://github.com/reactive/data-client/commit/bf3ac7966dc615b1dc6cc6c6d600148fdca4e354), [`ed4ec6d`](https://github.com/reactive/data-client/commit/ed4ec6dc516ac9e3977de7ec9018bff962626133)]:
  - @data-client/core@0.15.3

## 0.15.0

### Minor Changes

- [`733091f`](https://github.com/reactive/data-client/commit/733091f09b503ef7bb7d435a1d86dd7cbcfd96bb) Thanks [@ntucker](https://github.com/ntucker)! - Never wrap renderDataCompose().result in ref. Just passthrough the return value directly. Always.

  ### Before

  ```ts
  const { result, cleanup } = await renderDataCompose(() =>
    useSuspense(CoolerArticleResource.get, { id: payload.id }),
  );

  const articleRef = await result.value;
  expect(articleRef.value.title).toBe(payload.title);
  expect(articleRef.value.content).toBe(payload.content);
  ```

  ### After

  ```ts
  const { result, cleanup } = await renderDataCompose(() =>
    useSuspense(CoolerArticleResource.get, { id: payload.id }),
  );

  const articleRef = await result;
  expect(articleRef.value.title).toBe(payload.title);
  expect(articleRef.value.content).toBe(payload.content);
  ```

- [`354b44c`](https://github.com/reactive/data-client/commit/354b44ca60a95cca64619d19c3314090d8edb29e) Thanks [@ntucker](https://github.com/ntucker)! - @data-client/vue first release

- [#3591](https://github.com/reactive/data-client/pull/3591) [`aecd59b`](https://github.com/reactive/data-client/commit/aecd59becae7fb722eee4bd5035f2a654e75d5d8) Thanks [@ntucker](https://github.com/ntucker)! - `renderDataCompose()` awaits until the composable runs

  ### Before

  ```ts
  const { result, cleanup } = renderDataCompose(() =>
    useCache(CoolerArticleResource.get, { id: payload.id }),
  );

  // Wait for initial render
  await waitForNextUpdate();

  expect(result.current).toBeDefined();
  ```

  ### After

  ```ts
  const { result, cleanup } = await renderDataCompose(() =>
    useCache(CoolerArticleResource.get, { id: payload.id }),
  );

  expect(result.value).toBeDefined();
  ```

- [#3591](https://github.com/reactive/data-client/pull/3591) [`aecd59b`](https://github.com/reactive/data-client/commit/aecd59becae7fb722eee4bd5035f2a654e75d5d8) Thanks [@ntucker](https://github.com/ntucker)! - `renderDataCompose().result` is now simply passes the composable result if it's a ref, or wraps it as computable ref

- [#3592](https://github.com/reactive/data-client/pull/3592) [`4c9465b`](https://github.com/reactive/data-client/commit/4c9465bdcb139d79ca7205925e93fc45d37f3281) Thanks [@ntucker](https://github.com/ntucker)! - Add useDLE()

  ```ts
  const { date, loading, error } = useDLE(
    CoolerArticleResource.get,
    computed(() => (props.id !== null ? { id: props.id } : null)),
  );
  ```

### Patch Changes

- [`d52fa38`](https://github.com/reactive/data-client/commit/d52fa38115950db8d3f3fde2d364c9f0ad8aaf65) Thanks [@ntucker](https://github.com/ntucker)! - Fixed race condition in useSuspense() where args change while initial suspense is not complete

- [#3584](https://github.com/reactive/data-client/pull/3584) [`6809480`](https://github.com/reactive/data-client/commit/68094805498056ff3353507478908b87bb03209a) Thanks [@ntucker](https://github.com/ntucker)! - Only run manager start/stop for app lifecycle - not every component mount

- [#3622](https://github.com/reactive/data-client/pull/3622) [`ad3964d`](https://github.com/reactive/data-client/commit/ad3964d65d245c459809f64afe17ebdf5fda5042) Thanks [@ntucker](https://github.com/ntucker)! - Add MockPlugin

  Example usage:

  ```ts
  import { createApp } from 'vue';
  import { DataClientPlugin } from '@data-client/vue';
  import { MockPlugin } from '@data-client/vue/test';

  const app = createApp(App);
  app.use(DataClientPlugin);
  app.use(MockPlugin, {
    fixtures: [
      {
        endpoint: MyResource.get,
        args: [{ id: 1 }],
        response: { id: 1, name: 'Test' },
      },
    ],
  });
  app.mount('#app');
  ```

  Interceptors allow dynamic responses based on request arguments:

  ```ts
  app.use(MockPlugin, {
    fixtures: [
      {
        endpoint: MyResource.get,
        response: (...args) => {
          const [{ id }] = args;
          return {
            id,
            name: `Dynamic ${id}`,
          };
        },
      },
    ],
  });
  ```

  Interceptors can also maintain state across calls:

  ```ts
  const interceptorData = { count: 0 };

  app.use(MockPlugin, {
    fixtures: [
      {
        endpoint: MyResource.get,
        response: function (this: { count: number }, ...args) {
          this.count++;
          const [{ id }] = args;
          return {
            id,
            name: `Call ${this.count}`,
          };
        },
      },
    ],
    getInitialInterceptorData: () => interceptorData,
  });
  ```

- [`eae4fe4`](https://github.com/reactive/data-client/commit/eae4fe4004ff506a020fac0ca7b322d7eda0aac2) Thanks [@ntucker](https://github.com/ntucker)! - renderDataClient -> renderDataCompose

  This keeps naming conventions closer to the React version

- [#3684](https://github.com/reactive/data-client/pull/3684) [`53de2ee`](https://github.com/reactive/data-client/commit/53de2eefb891a4783e3f1c7724dc25dc9e6a8e1f) Thanks [@ntucker](https://github.com/ntucker)! - Optimize normalization performance with faster loops and Set-based cycle detection

- [#3585](https://github.com/reactive/data-client/pull/3585) [`7408964`](https://github.com/reactive/data-client/commit/7408964419152da48cfb4ac13221aa1009796bea) Thanks [@ntucker](https://github.com/ntucker)! - renderDataClient -> mountDataClient
  renderDataComposable -> renderDataClient

- [#3585](https://github.com/reactive/data-client/pull/3585) [`7408964`](https://github.com/reactive/data-client/commit/7408964419152da48cfb4ac13221aa1009796bea) Thanks [@ntucker](https://github.com/ntucker)! - Make composables reactive to computed props

- [#3585](https://github.com/reactive/data-client/pull/3585) [`7408964`](https://github.com/reactive/data-client/commit/7408964419152da48cfb4ac13221aa1009796bea) Thanks [@ntucker](https://github.com/ntucker)! - Add useCache()

- [`1c945bb`](https://github.com/reactive/data-client/commit/1c945bbc4cd290a186914f16b9afd9e7501198ed) Thanks [@ntucker](https://github.com/ntucker)! - Update README with MockPlugin

- [`b03fa99`](https://github.com/reactive/data-client/commit/b03fa99f1327e91ffad840b90d4ac5ef05a358d3) Thanks [@ntucker](https://github.com/ntucker)! - Improve dependency injection console message

- Updated dependencies [[`a4092a1`](https://github.com/reactive/data-client/commit/a4092a14999bfe3aa5cf613bb009264ec723ff99), [`ad3964d`](https://github.com/reactive/data-client/commit/ad3964d65d245c459809f64afe17ebdf5fda5042), [`1f491a9`](https://github.com/reactive/data-client/commit/1f491a9e0082dca64ad042aaf7d377e17f459ae7), [`fcb7d7d`](https://github.com/reactive/data-client/commit/fcb7d7db8061c2a7e12632071ecb9c6ddd8d154f), [`1f491a9`](https://github.com/reactive/data-client/commit/1f491a9e0082dca64ad042aaf7d377e17f459ae7), [`4939456`](https://github.com/reactive/data-client/commit/4939456598c213ee81c1abef476a1aaccd19f82d), [`d44d36a`](https://github.com/reactive/data-client/commit/d44d36a7de0a18817486c4f723bf2f0e86ac9677), [`4dde1d6`](https://github.com/reactive/data-client/commit/4dde1d616e38d59b645573b12bbaba2f9cac7895), [`1f491a9`](https://github.com/reactive/data-client/commit/1f491a9e0082dca64ad042aaf7d377e17f459ae7)]:
  - @data-client/core@0.15.0
