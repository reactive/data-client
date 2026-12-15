---
title: Centralized side-effect orchestration with React
vue_title: Centralized side-effect orchestration with Vue
sidebar_label: Managers and Middleware
description: Safe programmatic access to the global store. Enables fully extensible and scalable side-effects.
image: /img/social/managers-card.png
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import StackBlitz from '@site/src/components/StackBlitz';
import BatchSetDemo from '../shared/\_BatchSetDemo.mdx';
import StreamManagerDemo from '../shared/\_StreamManagerDemo.mdx';
import ToastManagerDemo from '../shared/\_ToastManagerDemo.mdx';
import RefreshManagerDemo from '../shared/\_RefreshManagerDemo.mdx';
import SiteOnly from '@site/src/components/SiteOnly';

<head>
  <meta name="docsearch:pagerank" content="40"/>
</head>

# Managers and Middleware

<!-- global useEffect - centralized orchestration (talk about the problem we're solving - global side effects) -->

<!-- controller.set -> dispatch(createSet()) -> DevToolsManager -> NetworkManager -> SubManager -> reducer -> state -->

Reactive Data Client uses the [flux store](https://facebookarchive.github.io/flux/docs/in-depth-overview/) pattern, which is
characterized by an easy to [understand and debug](../getting-started/debugging.md) the store's [undirectional data flow](<https://en.wikipedia.org/wiki/Unidirectional_Data_Flow_(computer_science)>). State updates are performed by a [reducer function](https://github.com/reactive/data-client/blob/master/packages/core/src/state/reducer/createReducer.ts#L19).

<ThemedImage
alt="Manager flux flow"
sources={{
    light: useBaseUrl('/img/flux-full.png'),
    dark: useBaseUrl('/img/flux-full-dark.png'),
  }}
/>

In flux architectures, it is critical all functions in the flux loop are :react[[pure](https://react.dev/learn/keeping-components-pure)]:vue[[pure](https://en.wikipedia.org/wiki/Pure_function)].
Managers provide centralized orchestration of side effects. In other words, they are the means to interface
with the world outside <abbr title="Reactive Data Client">Data Client</abbr>.

For instance, [NetworkManager](../api/NetworkManager.md) orchestrates data fetching and [SubscriptionManager](../api/SubscriptionManager.md)
keeps track of which resources are subscribed with [useLive](../api/useLive.md) or [useSubscription](../api/useSubscription.md). By centralizing control, [NetworkManager](../api/NetworkManager.md) automatically deduplicates fetches, and [SubscriptionManager](../api/SubscriptionManager.md)
will keep only actively rendered resources updated.

This makes [Managers](../api/Manager.md) the best way to integrate additional side-effects like
[logging](#middleware-logging), [error reporting](#error-reporting), [metrics](#metrics),
[notifications](#notifications), [data streams](#data-stream), [refreshing on focus or reconnect](#refresh-on-focus),
[cross-tab synchronization](#cross-tab-sync), and [offline persistence](#persistence).
They can also be customized to change core behaviors.

| Default managers                                     |                                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [NetworkManager](../api/NetworkManager.md)           | Turns fetch dispatches into network calls                                            |
| [SubscriptionManager](../api/SubscriptionManager.md) | Handles polling [subscriptions](../getting-started/data-dependency.md#subscriptions) |
| [DevToolsManager](../api/DevToolsManager.md)         | Enables [debugging](../getting-started/debugging.md)                                 |
| Extra managers                                       |
| [LogoutManager](../api/LogoutManager.md)             | Handles HTTP `401` (or other logout conditions)                                      |

Each store gets its own Managers from the [managers function](../api/Manager.md#adding). A Manager's constructor
stores its options, its fields hold state about its store, and [init()](../api/Manager.md#init) and
[cleanup()](../api/Manager.md#cleanup) start and stop its timers and connections. See
[Manager lifetimes](../api/Manager.md#lifetimes).

## Examples

Reactive Data Client improves type-safety and ergonomics by performing dispatches and store access with
its [Controller](../api/Controller.md)

### Middleware logging

```typescript framework-imports
import type { Manager, Middleware } from '@data-client/react';

export default class LoggingManager implements Manager {
  middleware: Middleware = controller => next => async action => {
    console.log('before', action, controller.getState());
    await next(action);
    console.log('after', action, controller.getState());
  };

  cleanup() {}
}
```

### Error reporting {#error-reporting}

| Unawaited fetch fails                                                                     | Reaches global handlers (Sentry, console)?   |
| ----------------------------------------------------------------------------------------- | -------------------------------------------- |
| Read: hooks, [fetch()](../api/Controller.md#fetch) without `sideEffect`, `fetchIfStale()` | No: stored, so components reading it show it |
| Mutation: `fetch()` with `sideEffect: true`                                               | Yes                                          |

To report every failed fetch, awaited or not, send [SET_RESPONSE](../api/Actions.md#set_response) actions with `error`
set to a service like [Sentry](https://sentry.io):

:::react

```typescript
import {
  type Manager,
  type Middleware,
  actionTypes,
} from '@data-client/react';
import { captureException } from '@sentry/react';

export default class ErrorReportManager implements Manager {
  middleware: Middleware = controller => next => async action => {
    if (action.type === actionTypes.SET_RESPONSE && action.error)
      captureException(action.response, {
        extra: { endpoint: action.endpoint.name, args: action.args },
      });
    return next(action);
  };

  cleanup() {}
}
```

:::

:::vue

```typescript
import {
  type Manager,
  type Middleware,
  actionTypes,
} from '@data-client/vue';
import { captureException } from '@sentry/vue';

export default class ErrorReportManager implements Manager {
  middleware: Middleware = controller => next => async action => {
    if (action.type === actionTypes.SET_RESPONSE && action.error)
      captureException(action.response, {
        extra: { endpoint: action.endpoint.name, args: action.args },
      });
    return next(action);
  };

  cleanup() {}
}
```

:::

Then [add it](../api/Manager.md#adding) before the defaults:
`managers = () => [new ErrorReportManager(), ...getDefaultManagers()]`.

### Metrics {#metrics}

Track fetch timing by observing [FETCH](../api/Actions.md#fetch) actions. `action.meta.promise`
resolves when the fetch completes. List it before `...getDefaultManagers()` so it sees each FETCH
before [NetworkManager](../api/NetworkManager.md) handles it.

```typescript framework-imports
import {
  type Manager,
  type Middleware,
  actionTypes,
} from '@data-client/react';
import { trackTiming } from './analytics';

export default class MetricsManager implements Manager {
  middleware: Middleware = controller => next => async action => {
    if (action.type === actionTypes.FETCH) {
      const start = performance.now();
      action.meta.promise
        .finally(() => {
          trackTiming(action.endpoint.name, performance.now() - start);
        })
        // the fetch's caller handles errors; this only observes timing
        .catch(() => {});
    }
    return next(action);
  };

  cleanup() {}
}
```

### Notifications (toasts) {#notifications}

Show a toast when any [mutation](/rest/guides/side-effects) succeeds or fails.

<ToastManagerDemo />

<SiteOnly>

:::react

The server rejects changes to the archived task, so checking it off rolls back with an error toast.
Check off a task to try it. Edit the messages in `ToastManager` and the preview runs your version.

:::

</SiteOnly>

### Refresh on focus or reconnect {#refresh-on-focus}

[Controller.expireAll()](../api/Controller.md#expireAll) marks data as [Stale](../concepts/expiry-policy.md#stale),
triggering refetch of any _actively rendered_ data without suspending ([stale-while-revalidate](./expiry-policy.md)).
[init()](../api/Manager.md#init) and [cleanup()](../api/Manager.md#cleanup) manage the event listeners.

<RefreshManagerDemo />

<SiteOnly>

:::react

Each time the window regains focus or comes back online, every rate refetches and its fetch time
updates, without a loading state. Switch to another tab or app and back to try it.

:::

</SiteOnly>

### Cross-tab synchronization {#cross-tab-sync}

When a mutation succeeds in one tab, mark data stale in all other tabs using
[BroadcastChannel](https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel).

```typescript framework-imports
import {
  type Controller,
  type Manager,
  type Middleware,
  actionTypes,
} from '@data-client/react';

export default class TabSyncManager implements Manager {
  declare protected controller: Controller;
  declare protected channel?: BroadcastChannel;

  middleware: Middleware = controller => {
    this.controller = controller;
    return next => async action => {
      if (
        action.type === actionTypes.SET_RESPONSE &&
        action.endpoint.sideEffect &&
        !action.error
      )
        this.channel?.postMessage('mutation');
      return next(action);
    };
  };

  init() {
    this.channel = new BroadcastChannel('data-client');
    this.channel.onmessage = () =>
      this.controller.expireAll({ testKey: () => true });
  }

  cleanup() {
    this.channel?.close();
    delete this.channel;
  }
}
```

### Offline persistence {#persistence}

Persist the store with [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
(here via [idb-keyval](https://www.npmjs.com/package/idb-keyval)); restore it with
:react[[DataProvider's initialState](../api/DataProvider.md#initialState)]:vue[[DataClientPlugin's `initialState` option](../api/DataClientPlugin.md#initialState)]. IndexedDB writes are
asynchronous and use [structured clone](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)
instead of blocking the main thread with JSON serialization like `localStorage` would.
Debouncing writes keeps rapid action bursts cheap. Consider [expiry times](./expiry-policy.md)
when restoring.

```typescript framework-imports
import type { Controller, Manager, Middleware } from '@data-client/react';
import { set } from 'idb-keyval';

export default class PersistManager implements Manager {
  declare protected controller: Controller;
  declare protected timer?: ReturnType<typeof setTimeout>;

  middleware: Middleware = controller => {
    this.controller = controller;
    return next => async action => {
      await next(action);
      // debounce: persist at most once per second
      clearTimeout(this.timer);
      this.timer = setTimeout(this.persist, 1000);
    };
  };

  protected persist = () => {
    delete this.timer;
    // in-flight optimistic updates reference functions, so are not persistable
    const state = { ...this.controller.getState(), optimistic: [] };
    set('data-client', state);
  };

  // write what the debounce still holds, so the last changes are not lost
  cleanup() {
    if (this.timer === undefined) return;
    clearTimeout(this.timer);
    this.persist();
  }
}
```

:::react

```tsx title="index.tsx"
import { DataProvider, getDefaultManagers } from '@data-client/react';
import { createRoot } from 'react-dom/client';
import { get } from 'idb-keyval';
import App from './App';
import PersistManager from './PersistManager';

const managers = () => [new PersistManager(), ...getDefaultManagers()];
const initialState = await get('data-client');

createRoot(document.body).render(
  <DataProvider initialState={initialState} managers={managers}>
    <App />
  </DataProvider>,
);
```

:::

:::vue

```ts title="main.ts"
import { createApp } from 'vue';
import { DataClientPlugin, getDefaultManagers } from '@data-client/vue';
import { get } from 'idb-keyval';
import App from './App.vue';
import PersistManager from './PersistManager';

const managers = () => [new PersistManager(), ...getDefaultManagers()];
const initialState = await get('data-client');

const app = createApp(App);
app.use(DataClientPlugin, { initialState, managers });
app.mount('#app');
```

:::

### Middleware data stream (push-based) {#data-stream}

Adding a manager to process data pushed from the server by [websockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
or [Server Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) ensures
we can maintain fresh data when the data updates are independent of user action. For example, a trading app's
price, or a real-time collaborative editor.

```typescript framework-imports
import type {
  Manager,
  Middleware,
  Controller,
  EntityInterface,
} from '@data-client/react';

export default class StreamManager implements Manager {
  declare protected controller: Controller;
  declare protected evtSource: WebSocket | EventSource;
  declare protected createEventSource: () => WebSocket | EventSource;
  declare protected entities: Record<string, EntityInterface>;

  constructor(
    createEventSource: () => WebSocket | EventSource,
    entities: Record<string, EntityInterface>,
  ) {
    this.createEventSource = createEventSource;
    this.entities = entities;
  }

  middleware: Middleware = controller => {
    this.controller = controller;
    return next => async action => next(action);
  };

  connect() {
    this.evtSource = this.createEventSource();
    // highlight-start
    this.evtSource.onmessage = (event: MessageEvent) => {
      try {
        const msg: { type: string; args: [any]; data: any } = JSON.parse(
          event.data,
        );
        if (msg.type in this.entities)
          this.controller.set(
            this.entities[msg.type],
            ...msg.args,
            msg.data,
          );
      } catch (e) {
        console.error('Failed to handle message');
        console.error(e);
      }
    };
    // highlight-end
  }

  init() {
    this.connect();
  }

  cleanup() {
    this.evtSource?.close();
  }
}
```

[Controller.set()](../api/Controller.md#set) allows directly updating [Querable Schemas](/rest/api/schema#queryable)
directly with `event.data`.

:::react

<StreamManagerDemo />

:::

:::react

#### React Native: close streams in the background {#data-stream-react-native}

Managers keep running when a React Native app goes to the background. Close the stream there, and open a new one when
the app is active again:

```typescript
import { AppState, type NativeEventSubscription } from 'react-native';

export default class StreamManager implements Manager {
  // ...
  declare protected evtSource?: WebSocket | EventSource;
  declare protected appStateListener?: NativeEventSubscription;

  init() {
    this.connect();
    // highlight-start
    this.appStateListener = AppState.addEventListener('change', state => {
      if (state === 'background') this.disconnect();
      else if (state === 'active' && !this.evtSource) this.connect();
    });
    // highlight-end
  }

  disconnect() {
    this.evtSource?.close();
    this.evtSource = undefined;
  }

  cleanup() {
    this.appStateListener?.remove();
    this.disconnect();
  }
}
```

- Close only on `background`. iOS sets `inactive` while Control Center or Face ID covers the app, which is still on
  screen.
- Keep reconnects cheap. Android sets `background` for any screen opened on top, like a permission dialog or a file
  picker.
- Messages sent while the app is away are lost. Send a snapshot on connect, or call
  [expireAll()](../api/Controller.md#expireAll) for the stream's endpoints after reconnecting.

Polling needs no code: [PollingSubscription](../api/PollingSubscription.md) catches up when the app returns.

:::

#### Batching high-frequency updates {#batching}

Streams like exchange tickers can send hundreds of messages per second, and connections often start with a large snapshot.
Rather than calling `set()` per message, buffer them and write each batch with an [Array](/rest/api/Array) schema.
[Controller.set([Entity], rows)](../api/Controller.md#set-array) normalizes every row in one store update.

```typescript
export default class StreamManager implements Manager {
  // ...
  protected buffer: Record<string, any[]> = {};
  declare protected flushTimeout?: ReturnType<typeof setTimeout>;

  connect() {
    this.evtSource = this.createEventSource();
    this.evtSource.onmessage = event => {
      const msg = JSON.parse(event.data);
      if (msg.type in this.entities) {
        (this.buffer[msg.type] ??= []).push(msg.data);
        this.flushTimeout ??= setTimeout(this.flush, 50);
      }
    };
  }

  // highlight-start
  flush = () => {
    const buffer = this.buffer;
    this.buffer = {};
    this.flushTimeout = undefined;
    for (const type in buffer) {
      this.controller.set([this.entities[type]], buffer[type]);
    }
  };
  // highlight-end

  cleanup() {
    this.evtSource?.close();
    clearTimeout(this.flushTimeout);
    this.flushTimeout = undefined;
    this.buffer = {};
  }
}
```

Rows in one batch that share a pk merge in order and skip [Entity.shouldReorder()](/rest/api/Entity#shouldreorder),
so buffer only the latest message per pk when order matters.

:::react

<BatchSetDemo />

:::

#### Skipping DevTools for high-frequency updates

When using WebSockets or other real-time data sources, you may want to skip logging
certain high-frequency actions to [DevToolsManager](../api/DevToolsManager.md) to avoid
overwhelming the browser extension.

```typescript framework-imports
import { getDefaultManagers, actionTypes } from '@data-client/react';
import StreamManager from './StreamManager';
import { Ticker } from './Ticker';

export default function getManagers() {
  return [
    new StreamManager(() => new WebSocket('wss://ws-feed.example.com'), {
      ticker: Ticker,
    }),
    ...getDefaultManagers({
      devToolsManager: {
        // Increase latency buffer for high-frequency updates
        latency: 1000,
        // Skip WebSocket SET actions to avoid log spam
        // (batched writes use the [Ticker] schema)
        predicate: (state, action) =>
          action.type !== actionTypes.SET ||
          (action.schema !== Ticker && action.schema[0] !== Ticker),
      },
    }),
  ];
}
```

:::react

### Coin App

<StackBlitz app="coin-app" file="src/getManagers.ts,src/resources/Ticker.ts,src/pages/AssetDetail/AssetPrice.tsx,src/resources/StreamManager.ts" height="600" />

:::
