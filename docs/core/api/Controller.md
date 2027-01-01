---
title: Controller - Typesafe imperative store access
sidebar_label: Controller
---

import ProviderManagers from '../shared/_provider_managers.mdx';

<head>
  <meta name="docsearch:pagerank" content="30"/>
</head>

import LanguageTabs from '@site/src/components/LanguageTabs';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import StackBlitz from '@site/src/components/StackBlitz';
import BatchSetDemo from '../shared/\_BatchSetDemo.mdx';

# Controller

`Controller` gives type-safe access to the Reactive Data Client [store and its lifecycle](./Manager.md#control-flow).
Each store has one `Controller`.

`Controller` memoizes denormalization for global referential equality: unchanged store data gives the same object
wherever it is read. This keeps rendering and lookups fast.

`Controller` is provided:

- [Managers](./Manager.md) as the first argument in [Manager.middleware](./Manager.md#middleware)
- :react[React]:vue[Vue] with [useController()](./useController.md)
- :react[[Unit testing hooks](../guides/unit-testing-hooks.md) with [renderDataHook()](./renderDataHook.md#controller)]:vue[[Unit testing composables](../guides/unit-testing-composables.md) with `renderDataCompose()` from `@data-client/vue/test`]

```ts
class Controller {
  /*************** Action Dispatchers ***************/
  fetch(endpoint, ...args): ReturnType<E>;
  fetchIfStale(endpoint, ...args): Promise<Denormalize<E['schema']>>;
  expireAll({ testKey }): Promise<void>;
  invalidate(endpoint, ...args): Promise<void>;
  invalidateAll({ testKey }): Promise<void>;
  resetEntireStore(): Promise<void>;
  set(queryable, ...args, value): Promise<void>;
  set([Entity], rows): Promise<void>;
  setResponse(endpoint, ...args, response): Promise<void>;
  setError(endpoint, ...args, error): Promise<void>;
  resolve(endpoint, { args, response, fetchedAt, error }): Promise<void>;
  subscribe(endpoint, ...args): Promise<void>;
  unsubscribe(endpoint, ...args): Promise<void>;
  /*************** Data Access ***************/
  get(queryable, ...args, state): DenormalizeNullable<typeof queryable> | undefined;
  getResponse(endpoint, ...args, state): { data; expiryStatus; expiresAt };
  getError(endpoint, ...args, state): ErrorTypes | undefined;
  snapshot(state: State<unknown>, fetchedAt?: number): SnapshotInterface;
  getState(): State<unknown>;
}
```

## Action Dispatchers

### fetch(endpoint, ...args) {#fetch}

Fetches the endpoint with the given args. When the fetch completes, the response or error goes into the cache.

<Tabs
defaultValue="Create"
values={[
{ label: 'Create', value: 'Create' },
{ label: 'Update', value: 'Update' },
{ label: 'Delete', value: 'Delete' },
]}>
<TabItem value="Create">

:::react

```tsx
import { useController } from '@data-client/react';
import { PostResource } from './PostResource';

function CreatePost() {
  const ctrl = useController();

  return (
    <form
      onSubmit={e =>
        ctrl.fetch(PostResource.getList.push, new FormData(e.currentTarget))
      }
    >
      {/* ... */}
    </form>
  );
}
```

:::

:::vue

```html title="CreatePost.vue"
<script setup lang="ts">
  import { useController } from '@data-client/vue';
  import { PostResource } from './PostResource';

  const ctrl = useController();

  const handleSubmit = (e: Event) =>
    ctrl.fetch(
      PostResource.getList.push,
      new FormData(e.target as HTMLFormElement),
    );
</script>

<template>
  <form @submit.prevent="handleSubmit"><!-- ... --></form>
</template>
```

:::

</TabItem>
<TabItem value="Update">

:::react

```tsx
import { useController } from '@data-client/react';
import { PostResource } from './PostResource';

function UpdatePost({ id }: { id: string }) {
  const ctrl = useController();

  return (
    <form
      onSubmit={e =>
        ctrl.fetch(PostResource.update, { id }, new FormData(e.currentTarget))
      }
    >
      {/* ... */}
    </form>
  );
}
```

:::

:::vue

```html title="UpdatePost.vue"
<script setup lang="ts">
  import { useController } from '@data-client/vue';
  import { PostResource } from './PostResource';

  const props = defineProps<{ id: string }>();
  const ctrl = useController();

  const handleSubmit = (e: Event) =>
    ctrl.fetch(
      PostResource.update,
      { id: props.id },
      new FormData(e.target as HTMLFormElement),
    );
</script>

<template>
  <form @submit.prevent="handleSubmit"><!-- ... --></form>
</template>
```

:::

</TabItem>
<TabItem value="Delete">

:::react

```tsx
import { useController } from '@data-client/react';
import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import { Post, PostResource } from './PostResource';

function PostListItem({ post }: { post: Post }) {
  const ctrl = useController();
  const navigate = useNavigate();

  const handleDelete = useCallback(
    async e => {
      await ctrl.fetch(PostResource.delete, { id: post.id });
      navigate('/');
    },
    [ctrl, post.id],
  );

  return (
    <div>
      <h3>{post.title}</h3>
      <button onClick={handleDelete}>X</button>
    </div>
  );
}
```

:::

:::vue

```html title="PostListItem.vue"
<script setup lang="ts">
  import { useController } from '@data-client/vue';
  import { useRouter } from 'vue-router';
  import { Post, PostResource } from './PostResource';

  const props = defineProps<{ post: Post }>();
  const ctrl = useController();
  const router = useRouter();

  const handleDelete = async () => {
    await ctrl.fetch(PostResource.delete, { id: props.post.id });
    router.push('/');
  };
</script>

<template>
  <div>
    <h3>{{ post.title }}</h3>
    <button @click="handleDelete">X</button>
  </div>
</template>
```

:::

</TabItem>
</Tabs>

:::tip

`fetch` has the same return value as the [Endpoint](/rest/api/Endpoint) passed to it.
With a schema, it returns the denormalized value.

```ts
const controller = useController();

const post = await controller.fetch(
  PostResource.getList.push,
  createPayload,
);
post.title;
post.pk();
```

:::

#### Endpoint.sideEffect

[sideEffect](/rest/api/Endpoint#sideeffect) changes how `fetch()` behaves:

##### true

- Resolves _before_ the cache update is [committed](https://react.dev/learn/render-and-commit#step-3-react-commits-changes-to-the-dom).
- Every call starts a new fetch.
- Unawaited, it rejects unhandled, since no component reads its error. Await it, or use
  [useLoading()](./useLoading.md) to show the error.

##### false | undefined

- Resolves _after_ the cache update is [committed](https://react.dev/learn/render-and-commit#step-3-react-commits-changes-to-the-dom).
- Identical requests are deduplicated, so only one is in flight at a time.
  - To start a _new_ request, abort the one in flight first.
- Safe unawaited: the error is stored for components reading that endpoint, so it never reaches global
  unhandled-rejection handlers ([report it](../concepts/managers.md#error-reporting) instead). `await` still rejects.

### fetchIfStale(endpoint, ...args) {#fetchIfStale}

Fetches only when the data is missing, [stale](../concepts/expiry-policy.md#stale) or [invalid](../concepts/expiry-policy.md#invalid),
and always returns a Promise of the latest fetch's outcome. This avoids overfetching fresh data when prefetching.

| Cache | Fetches | `await` gives | Not awaited |
| --- | --- | --- | --- |
| Missing, stale or invalid | Yes, like [fetch()](#fetch) | The fetched data, or rejects with its error | The error is stored; no unhandled rejection |
| Fresh | No | The cached data | Nothing happens |
| The latest fetch failed within [errorExpiryLength](/rest/api/Endpoint#errorexpirylength) | No | Rejects with that error, like [useSuspense()](./useSuspense.md) throws it | Nothing happens |

So prefetches don't need to be awaited or caught: components reading that endpoint show a stored error as usual.
Unawaited failures don't reach global unhandled-rejection handlers, so report fetch errors with an
[error reporting Manager](../concepts/managers.md#error-reporting). A `.then()` chained onto the result makes a new
Promise, so end that chain with `.catch()`.

```ts
// start a secondary request without waiting for it
controller.fetchIfStale(CommentResource.getList, { issueId });
// wait for the data; rejects if that fetch fails
const issue = await controller.fetchIfStale(IssueResource.get, { id: issueId });
```

To check whether data is cached and fresh without fetching, read [getResponse()](#getResponse) synchronously.

:::react

#### In route loaders {#fetchIfStale-loaders}

A loader starts the next page's fetches before it renders. Like [useSuspense()](./useSuspense.md), navigation should wait
only when the cached data can't render: when it's missing, invalidated, or stale from an
[invalidIfStale](../concepts/expiry-policy.md#endpointinvalidifstale) endpoint. Stale data renders at once and
refetches. How to get that depends on what the router waits for:

| Router | In the loader | Nothing cached |
| --- | --- | --- |
| Changes the route in a [transition](https://react.dev/reference/react/startTransition), like the Next.js App Router, React Router 7, TanStack Router or [@anansi/router](https://www.npmjs.com/package/@anansi/router) | Start every `fetchIfStale()` without awaiting it, so the router has nothing to wait for | The current page stays until the new one is ready, unless the new page has its own Suspense boundary (like an [AsyncBoundary](./AsyncBoundary.md) or a TanStack Router `pendingComponent`), which shows its fallback. @anansi/router skips the transition on back and forward |
| Renders the loader's return value, or doesn't change the route in a transition (React Router 6 without its `v7_startTransition` flag) | Return the cached data when it can render; otherwise return `fetchIfStale()` | The router waits for the fetch |

The Next.js App Router has no loaders: `useSuspense()` fetches as the page renders.

```ts title="Router with transitions"
import type { Controller } from '@data-client/react';
import { CommentResource } from './resources/Comment';
import { IssueResource } from './resources/Issue';

export const issueLoader =
  (ctrl: Controller) =>
  ({ params }: { params: { id: string } }) => {
    // not awaited: the route changes at once, and useSuspense() waits inside the transition
    ctrl.fetchIfStale(IssueResource.get, { id: params.id });
    ctrl.fetchIfStale(CommentResource.getList, { issueId: params.id });
    // React Router 6 requires a return value
    return null;
  };
```

When server rendering waits for the loader, as @anansi/core's `prefetchSpout` does for @anansi/router's `resolveData`,
also await the first view's fetch so the first HTML includes its data. Add `.catch(() => {})` (or use
`Promise.allSettled()` for several), so a failure never rejects unhandled on the client; `useSuspense()` still shows the
error.

```ts
resolveData: async (controller: Controller, { id }: { id: string }) => {
  controller.fetchIfStale(CommentResource.getList, { issueId: id });
  await controller.fetchIfStale(IssueResource.get, { id }).catch(() => {});
},
```

```ts title="Router that renders loader data"
import { ExpiryStatus, type Controller } from '@data-client/react';
import { IssueResource } from './resources/Issue';

export const issueLoader =
  (ctrl: Controller) =>
  ({ params }: { params: { id: string } }) => {
    const args = { id: params.id };
    const { data, expiryStatus } = ctrl.getResponse(
      IssueResource.get,
      args,
      ctrl.getState(),
    );
    const fetched = ctrl.fetchIfStale(IssueResource.get, args);
    // stale data is still Valid, so it returns at once
    return expiryStatus === ExpiryStatus.Valid ? data : fetched;
  };
```

A loader that returns a pending fetch lets the router show its own pending and error UI, but it holds navigation while
the request runs. That tradeoff comes with waiting for loader data, whatever fetches it.

<StackBlitz app="github-app" file="src/routing/routes.tsx" view="editor" />

:::

### expireAll(\{ testKey }) {#expireAll}

Sets all responses' [expiry status](../concepts/expiry-policy.md) matching `testKey` to [Stale](../concepts/expiry-policy.md#stale).

Use it to refresh only the data on screen when the cache holds many sets of args.

:::react

```tsx
import { type Controller, useController } from '@data-client/react';
import { AccountResource, TradeResource, type Trade } from './resources';
import { Form, FormField } from './Form';

const createTradeHandler =
  (ctrl: Controller, userId: string) => async (trade: Trade) => {
    await ctrl.fetch(TradeResource.getList.push, { user: userId }, trade);
    // highlight-start
    ctrl.expireAll(AccountResource.get);
    ctrl.expireAll(AccountResource.getList);
    // highlight-end
  };

function CreateTrade({ userId }: { userId: string }) {
  const handleTrade = createTradeHandler(useController(), userId);

  return (
    <Form onSubmit={handleTrade}>
      <FormField name="ticker" />
      <FormField name="amount" type="number" />
      <FormField name="price" type="number" />
    </Form>
  );
}
```

:::

:::vue

```html title="CreateTrade.vue"
<script setup lang="ts">
  import { useController } from '@data-client/vue';
  import { AccountResource, TradeResource, type Trade } from './resources';
  import TradeForm from './TradeForm.vue';

  const props = defineProps<{ userId: string }>();
  const ctrl = useController();

  const handleTrade = async (trade: Trade) => {
    await ctrl.fetch(
      TradeResource.getList.push,
      { user: props.userId },
      trade,
    );
    // highlight-start
    ctrl.expireAll(AccountResource.get);
    ctrl.expireAll(AccountResource.getList);
    // highlight-end
  };
</script>

<template>
  <TradeForm @submit="handleTrade" />
</template>
```

:::

:::tip

Often it is better to [include mutation side effects in the mutation response](/rest/guides/side-effects). This
reduces load, improves performance and keeps state consistent.

:::

### invalidate(endpoint, ...args) {#invalidate}

Forces refetching :react[and suspense ]on [useSuspense](./useSuspense.md) with the same Endpoint
and parameters.:vue[ Mounted components [keep showing their current data](../concepts/expiry-policy.md#invalidate)
until the refetch resolves.]

:::react

```tsx
import { useController, useSuspense } from '@data-client/react';
import { ArticleResource } from './ArticleResource';

function ArticleName({ id }: { id: string }) {
  const article = useSuspense(ArticleResource.get, { id });
  const ctrl = useController();

  return (
    <div>
      <h1>{article.title}</h1>
      <button onClick={() => ctrl.invalidate(ArticleResource.get, { id })}>
        Fetch &amp; suspend
      </button>
    </div>
  );
}
```

:::

:::vue

```html title="ArticleName.vue"
<script setup lang="ts">
  import { useController, useSuspense } from '@data-client/vue';
  import { ArticleResource } from './ArticleResource';

  const props = defineProps<{ id: string }>();
  const ctrl = useController();
  const article = await useSuspense(ArticleResource.get, () => ({
    id: props.id,
  }));
</script>

<template>
  <div>
    <h1>{{ article.title }}</h1>
    <button @click="ctrl.invalidate(ArticleResource.get, { id })">
      Refetch
    </button>
  </div>
</template>
```

:::

::::vue

:::tip[Show the Suspense fallback again]

Remount the component with a new `key` after invalidating; the new instance suspends on the invalid data.
`timeout="0"` makes `<Suspense>` show its fallback while it waits instead of the old content. Remounting
resets the component's local state.

```html title="ArticlePage.vue"
<script setup lang="ts">
  import { ref } from 'vue';
  import { useController } from '@data-client/vue';
  import { ArticleResource } from './ArticleResource';
  import ArticleName from './ArticleName.vue';

  const props = defineProps<{ id: string }>();
  const ctrl = useController();
  const remountKey = ref(0);

  async function reload() {
    await ctrl.invalidate(ArticleResource.get, { id: props.id });
    remountKey.value++;
  }
</script>

<template>
  <button @click="reload">Reload</button>
  <Suspense timeout="0">
    <ArticleName :key="remountKey" :id="id" />
    <template #fallback><Loading /></template>
  </Suspense>
</template>
```

:::

::::

::::react

:::tip

To refresh while still showing stale data, use [Controller.fetch](#fetch).

:::

::::

:::tip[Invalidate many endpoints at once]

Use [schema.Invalidate](/rest/api/Invalidate) to invalidate every endpoint that contains a given entity.

For REST, try [Resource.delete](/rest/api/resource#delete).

```ts
// deletes MyResource(5)
// this will refetch MyResource.get({id: '5'})
// and remove it from MyResource.getList
controller.setResponse(MyResource.delete, { id: '5' }, { id: '5' });
```

:::

### invalidateAll(\{ testKey }) {#invalidateAll}

[Invalidates](../concepts/expiry-policy.md#invalid) all [endpoint keys](/rest/api/RestEndpoint#key) matching `testKey`.

:::react

```tsx
import { useController, useSuspense } from '@data-client/react';
import { ArticleResource } from './ArticleResource';

function ArticleName({ id }: { id: string }) {
  const article = useSuspense(ArticleResource.get, { id });
  const ctrl = useController();

  return (
    <div>
      <h1>{article.title}</h1>
      <button onClick={() => ctrl.invalidateAll(ArticleResource.get)}>
        Fetch &amp; suspend
      </button>
    </div>
  );
}
```

:::

:::vue

```html title="ArticleName.vue"
<script setup lang="ts">
  import { useController, useSuspense } from '@data-client/vue';
  import { ArticleResource } from './ArticleResource';

  const props = defineProps<{ id: string }>();
  const ctrl = useController();
  const article = await useSuspense(ArticleResource.get, () => ({
    id: props.id,
  }));
</script>

<template>
  <div>
    <h1>{{ article.title }}</h1>
    <button @click="ctrl.invalidateAll(ArticleResource.get)">
      Refetch
    </button>
  </div>
</template>
```

:::

::::react

:::tip

To refresh while still showing stale data, use [Controller.expireAll](#expireAll) instead.

:::

::::

The code below invalidates only GET endpoints on the test.com domain. Other domains stay in the cache.

```ts
const myDomain = 'http://test.com';
const testKey = (key: string) => key.startsWith(`GET ${myDomain}`);

function useLogout() {
  const ctrl = useController();
  return () => ctrl.invalidateAll({ testKey });
}
```

Also clear the cache on 401 (unauthorized) with [LogoutManager](./LogoutManager.md).

<ProviderManagers imports={['LogoutManager', 'getDefaultManagers']}>

```ts
import { unAuth } from '../authentication';

const myDomain = 'http://test.com';
const testKey = (key: string) => key.startsWith(`GET ${myDomain}`);

const managers = () => [
  new LogoutManager({
    handleLogout(controller) {
      // call custom unAuth function we defined
      unAuth();
      // still reset the store
      controller.invalidateAll({ testKey });
    },
  }),
  ...getDefaultManagers(),
];
```

</ProviderManagers>

### resetEntireStore() {#resetEntireStore}

Clears the entire Reactive Data Client cache. Responses to fetches in flight are not stored. Those fetches reject with a `ResetError` (`error.name === 'ResetError'`), except `sideEffect` fetches, which still settle with their own result or error.

Use it when a user logs out or the authenticated user changes.

:::react

```tsx
import { useController, useSuspense } from '@data-client/react';
import { useCallback } from 'react';
import { CurrentUserResource } from './CurrentUserResource';
import { impersonateUser } from './auth';

const USER_NUMBER_ONE: string = '1111';

function UserName() {
  const user = useSuspense(CurrentUserResource.get);
  const ctrl = useController();

  const becomeAdmin = useCallback(() => {
    // Changes the current user
    impersonateUser(USER_NUMBER_ONE);
    // highlight-next-line
    ctrl.resetEntireStore();
  }, [ctrl]);
  return (
    <div>
      <h1>{user.name}</h1>
      <button onClick={becomeAdmin}>Be Number One</button>
    </div>
  );
}
```

:::

:::vue

```html title="UserName.vue"
<script setup lang="ts">
  import { useController, useSuspense } from '@data-client/vue';
  import { CurrentUserResource } from './CurrentUserResource';
  import { impersonateUser } from './auth';

  const USER_NUMBER_ONE: string = '1111';

  const user = await useSuspense(CurrentUserResource.get);
  const ctrl = useController();

  const becomeAdmin = () => {
    // Changes the current user
    impersonateUser(USER_NUMBER_ONE);
    // highlight-next-line
    ctrl.resetEntireStore();
  };
</script>

<template>
  <div>
    <h1>{{ user.name }}</h1>
    <button @click="becomeAdmin">Be Number One</button>
  </div>
</template>
```

:::

### set(queryable, ...args, value) {#set}

Updates any [Queryable](/rest/api/schema#queryable) [Schema](/rest/api/schema#schema-overview), or many entities at once with an [Array](/rest/api/Array) or [Values](/rest/api/Values) schema.

```ts
ctrl.set(
  Todo,
  // which Todo to update
  { id: '5' },
  // merge this data into the Todo in the store
  { id: '5', title: 'tell me friends how great Data Client is' },
);
```

The value is typed by the schema: an [Entity](/rest/api/Entity) takes its fields (numbers and strings may be either),
while a [Collection](/rest/api/Collection) or [All](/rest/api/All) takes a list of rows. A [Query](/rest/api/Query)
takes the input of the schema it wraps, since `set()` normalizes that schema rather than reversing `process()`.

```ts
ctrl.set(TodoResource.getList.schema, [{ id: '5', completed: true }]);
```

[Collection.push](/rest/api/Collection#push), [unshift](/rest/api/Collection#unshift) and
[remove](/rest/api/Collection#remove) take the Collection's args, which pick the lists to change, and one row or a list
of rows.

```ts
ctrl.set(TodoResource.getList.schema.push, { userId: '1' }, [
  { id: '6', title: 'Buy milk' },
  { id: '7', title: 'Walk dog' },
]);
```

:::note Unions

When each member declares its discriminator as a literal (like `readonly type = 'first'`), a
[Union](/rest/api/Union) row is checked against the member it selects, so `{ type: 'first', secondField: 1 }` is an
error. Only declared fields are accepted, so a key read by a
`schemaAttribute` function must be declared on each member.

:::

Pass a function to derive the value from the stored one. This [prevents race conditions](https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state).
`push`, `unshift`, `remove` and `move` have no stored value to derive from, so they take rows and not a function.

```ts
const id = '2';
ctrl.set(Article, { id }, article => ({ id, votes: article.votes + 1 }));
```

#### set([Entity], rows) {#set-array}

Pass an [Array](/rest/api/Array) schema (`[Todo]` or `new schema.Array(Todo)`) and a list of rows to update
many entities in one store update. Each row merges with its stored entity; entities not in the list are untouched.

```ts
ctrl.set(
  [Todo],
  [
    { id: '5', completed: true },
    { id: '6', completed: false },
  ],
);
```

Rows are typed by the Entity's fields; numbers and strings may be either, and object, array and Date values are not
checked since rows are raw input.

For lists that mix Entity types, use a [Union](/rest/api/Union); each row is stored by its `type`:

```ts
const Feed = new schema.Union({ post: Post, comment: Comment }, 'type');

ctrl.set(
  [Feed],
  [
    { id: '1', type: 'post', title: 'Hello' },
    { id: '7', type: 'comment', body: 'Nice!' },
  ],
);
```

To delete many entities at once, use [Invalidate](/rest/api/Invalidate#batch-invalidation); rows only need their pk
fields:

```ts
ctrl.set([new schema.Invalidate(Todo)], [{ id: '5' }, { id: '6' }]);
```

To delete one, pass the Invalidate schema and its row:

```ts
ctrl.set(new schema.Invalidate(Todo), { id: '5' });
```

[Values](/rest/api/Values) schemas take an object of rows instead:

```ts
ctrl.set(new schema.Values(Todo), {
  '5': { id: '5', completed: true },
  '6': { id: '6', completed: false },
});
```

Array, Values and Invalidate schemas take no `args` (so [Entity.pk()](/rest/api/Entity#pk) and [Entity.process()](/rest/api/Entity#process)
receive `[]`) and no updater function. Rows that share a pk merge in list order, without
[Entity.shouldReorder()](/rest/api/Entity#shouldreorder). Use this instead of calling `set()` once per row, such as when
[batching high-frequency stream updates](../concepts/managers.md#batching).

:::react

<BatchSetDemo />

:::

### setResponse(endpoint, ...args, response) {#setResponse}

Stores `response` in cache for given [Endpoint](/rest/api/Endpoint) and args.

Components suspending on this [Endpoint](/rest/api/Endpoint) and args resolve. Existing data for that Endpoint and args is updated; entities merge with their stored fields.

:::react

```tsx
import { useController } from '@data-client/react';
import { useEffect } from 'react';
import { EndpointLookup } from './EndpointLookup';

function useWebsocketUpdates(url: string) {
  const ctrl = useController();

  useEffect(() => {
    const websocket = new WebSocket(url);

    websocket.onmessage = event => {
      const { endpoint, args, data } = JSON.parse(event.data);
      ctrl.setResponse(EndpointLookup[endpoint], ...args, data);
    };

    return () => websocket.close();
  }, [ctrl, url]);
}
```

:::

:::vue

```ts
const ctrl = useController();
let websocket: WebSocket;

onMounted(() => {
  websocket = new WebSocket(url);

  websocket.onmessage = event =>
    ctrl.setResponse(
      EndpointLookup[event.endpoint],
      ...event.args,
      event.data,
    );
});

onUnmounted(() => websocket.close());
```

:::

This is a proof of concept in :react[React]:vue[Vue]. A [Manager websockets implementation](../concepts/managers.md#data-stream)
is more robust.

### setError(endpoint, ...args, error) {#setError}

Stores `error` as the result of the [Endpoint](/rest/api/Endpoint) and args.

### resolve(endpoint, \{ args, response, fetchedAt, error }) {#resolve}

Resolves a specific fetch, storing the `response` in cache.

Like [setResponse](#setResponse), but `fetchedAt` ties the response to one fetch, so that fetch's optimistic update is
removed.

[NetworkManager](./NetworkManager.md) uses it. Use it when a Manager processes fetch requests.

Pass the fetch action's `action.meta.fetchedAt` as `fetchedAt`. Then the store drops responses to fetches started before
[resetEntireStore()](#resetEntireStore), and an old response doesn't settle a newer fetch of the same key.

### subscribe(endpoint, ...args) {#subscribe}

Adds a subscription to the [Endpoint](/rest/api/Endpoint) and args. Each call increments its subscriber count.

[useSubscription](./useSubscription.md) and [useLive](./useLive.md) call this on mount.

Custom :react[hooks]:vue[composables] can call it to subscribe based on other conditions.

:::react

```tsx
import {
  useController,
  type EndpointInterface,
  type FetchFunction,
  type Schema,
} from '@data-client/react';
import { useEffect } from 'react';

function useSubscribe<
  E extends EndpointInterface<FetchFunction, Schema | undefined, false | undefined>,
>(endpoint: E, ...args: readonly [...Parameters<E>]) {
  const controller = useController();
  const key = endpoint.key(...args);

  useEffect(() => {
    controller.subscribe(endpoint, ...args);
    return () => {
      controller.unsubscribe(endpoint, ...args);
    };
  }, [controller, key]);
}
```

:::

:::vue

```ts
const controller = useController();

// args can be a ref, computed or getter; this re-runs when it changes
watchEffect(onCleanup => {
  const currentArgs = toValue(args);
  controller.subscribe(endpoint, ...currentArgs);
  onCleanup(() => controller.unsubscribe(endpoint, ...currentArgs));
});
```

:::

### unsubscribe(endpoint, ...args) {#unsubscribe}

Removes a subscription to the [Endpoint](/rest/api/Endpoint) and args. Each call decrements its subscriber count; at
0, automatic updates stop.

[useSubscription](./useSubscription.md) and [useLive](./useLive.md) call this on unmount.

## Data Access

### get(schema, ...args, state) {#get}

Looks up any [Queryable](/rest/api/schema#queryable) [Schema](/rest/api/schema#schema-overview) in `state`.

#### Example

[useQuery](./useQuery.md) builds on it, and [Managers](./Manager.md) can use it to read the store safely.

:::react

```tsx title="useQuery.ts"
import {
  useController,
  StateContext,
  type Queryable,
  type SchemaArgs,
  type DenormalizeNullable,
} from '@data-client/react';
import { useContext } from 'react';

/** Oversimplified useQuery */
function useQuery<S extends Queryable>(
  schema: S,
  ...args: SchemaArgs<S>
): DenormalizeNullable<S> | undefined {
  const state = useContext(StateContext);
  const controller = useController();

  return controller.get(schema, ...args, state);
}
```

:::

:::vue

In components, [useQuery()](./useQuery.md) keeps the result reactive. Event handlers read its current value:

```ts
const props = defineProps<{ id: string }>();
const ctrl = useController();
const todo = useQuery(Todo, () => ({ id: props.id }));

const toggle = () => {
  if (!todo.value) return;
  ctrl.set(
    Todo,
    { id: props.id },
    { id: props.id, completed: !todo.value.completed },
  );
};
```

:::

### getResponse(endpoint, ...args, state) {#getResponse}

```ts title="returns"
{
  data: EndpointDataNullable<E>;
  expiryStatus: ExpiryStatus;
  expiresAt: number;
}
```

Gets the response for an endpoint and args from the given `state`.

#### data

The denormalized response. Every member keeps the same reference while its data is unchanged. Its type is [EndpointDataNullable](/rest/api/Endpoint#endpointdata).

#### [expiryStatus](../concepts/expiry-policy.md#expiry-status)

```ts
export enum ExpiryStatus {
  Invalid = 1,
  InvalidIfStale,
  Valid,
}
```

##### Valid

- Will never suspend.
- Might fetch if data is stale

##### InvalidIfStale

- Will suspend if data is stale.
- Might fetch if data is stale

##### Invalid

- Will always suspend:vue[ during setup; mounted components [keep their current data](../concepts/expiry-policy.md#invalidate) until the refetch resolves]
- Will always fetch

#### expiresAt

When the data expires, as a timestamp. Compare it to `Date.now()`.

#### Example

[useCache](./useCache.md) and [useSuspense](./useSuspense.md) build on it. [Managers](./Manager.md) can use it to look up a
response in the given state.

:::react

```tsx title="useCache.ts"
import {
  useController,
  StateContext,
  type EndpointInterface,
} from '@data-client/react';
import { useContext } from 'react';

/** Oversimplified useCache */
function useCache<E extends EndpointInterface>(
  endpoint: E,
  ...args: readonly [...Parameters<E>]
) {
  const state = useContext(StateContext);
  const controller = useController();
  return controller.getResponse(endpoint, ...args, state).data;
}
```

:::

:::vue

In components, [useCache()](./useCache.md) and [useSuspense()](./useSuspense.md) keep the result reactive. Event
handlers read their current value.

:::

```tsx title="MyManager.ts" framework-imports
import {
  type Manager,
  type Middleware,
  actionTypes,
} from '@data-client/react';

export default class MyManager implements Manager {
  declare protected websocket: WebSocket;

  middleware: Middleware = controller => {
    return next => async action => {
      if (action.type === actionTypes.FETCH) {
        console.log('The existing response of the requested fetch');
        console.log(
          controller.getResponse(
            action.endpoint,
            ...action.args,
            controller.getState(),
          ).data,
        );
      }
      next(action);
    };
  };

  cleanup() {
    this.websocket.close();
  }
}
```

### getError(endpoint, ...args, state) {#getError}

Gets the error for an endpoint and args, or `undefined` if there is none.

### snapshot(state, fetchedAt) {#snapshot}

Returns a [Snapshot](./Snapshot.md).

### getState() {#getState}

Gets the internal state of Reactive Data Client that has _already been [committed](https://react.dev/learn/render-and-commit#step-3-react-commits-changes-to-the-dom)_.

::::warning

Use it only outside components: in [Managers](./Manager.md), or in code like router loaders.

:::react

Calling getState() during render can cause data tearing.

:::

:::vue

Using getState() in a `computed()` or template won't update when the store changes. Use
[useQuery()](./useQuery.md) or [useCache()](./useCache.md) there instead.

:::

::::

To act on a mutation's result, use the value `fetch()` resolves with instead of `getState()`. A
[mutation](#endpointsideeffect) resolves _before_ the store is updated, so `getState()` doesn't have its response yet.
The resolved value is the denormalized response.

:::react

```tsx
import { useController } from '@data-client/react';
import { useNavigate } from 'react-router';
import { PostResource } from './PostResource';

function UpdatePost({ id }: { id: string }) {
  const ctrl = useController();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const post = await ctrl.fetch(
      PostResource.update,
      { id },
      new FormData(e.currentTarget),
    );
    navigate(`/posts/${post.id}`);
  };

  return <form onSubmit={handleSubmit}>{/* ... */}</form>;
}
```

:::

:::vue

```html title="UpdatePost.vue"
<script setup lang="ts">
  import { useController } from '@data-client/vue';
  import { useRouter } from 'vue-router';
  import { PostResource } from './PostResource';

  const props = defineProps<{ id: string }>();
  const ctrl = useController();
  const router = useRouter();

  const handleSubmit = async (e: Event) => {
    const post = await ctrl.fetch(
      PostResource.update,
      { id: props.id },
      new FormData(e.target as HTMLFormElement),
    );
    router.push(`/posts/${post.id}`);
  };
</script>

<template>
  <form @submit.prevent="handleSubmit"><!-- ... --></form>
</template>
```

:::
