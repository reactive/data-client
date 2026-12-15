---
frameworks: [react]
title: DataProvider - Normalized async data management in React
sidebar_label: <DataProvider />
description: High performance, globally consistent data management in React
---

import Installation from '../shared/\_installation.mdx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import StateType from '../shared/_state_type.mdx';
import GCPolicyOptions from '../shared/_gc_policy.mdx';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SiteOnly from '@site/src/components/SiteOnly';
import AgentOnly from '@site/src/components/AgentOnly';

# &lt;DataProvider />

Manages state, providing all context needed to use the hooks. Should be placed as high as possible
in application tree as any usage of the hooks is only possible for components below the provider
in the React tree. Keep it above your [Suspense boundaries](../getting-started/data-dependency.md#boundaries) too: its
backup `<Suspense>`, which shows "Uncaught Suspense" in development, catches before any boundary above it.

Prefer placing it above [`<Activity>`](https://react.dev/reference/react/Activity). `<Activity>` above `DataProvider`
also works, like when a tab or route that `<Activity>` hides has its own `DataProvider`. Hiding it
[pauses its Managers](./Manager.md#cleanup), so polling stops. Its store keeps applying responses.

<SiteOnly>

:::tip Coding agents

Right after installing `@data-client` packages, run `npx --no data-client-skills` (`pnpm exec data-client-skills`,
`yarn data-client-skills`) in the app's folder to link the [skills](../getting-started/agent-skills.md) they ship, then
read the skill that matches the task before writing app code, like `data-client-manager` for real-time data with
[Managers](./Manager.md). New app? [Coding agent setup](../getting-started/installation.md#agent-setup) does all of this.

:::

</SiteOnly>

<AgentOnly>

Right after installing `@data-client` packages, run `npx --no data-client-skills` (`pnpm exec data-client-skills`,
`yarn data-client-skills`) in the app's folder to link the skills they ship, then read the skill that matches the task
before writing app code, like `data-client-manager` for real-time data with [Managers](./Manager.md).

</AgentOnly>

<Installation />

## Props

```typescript
interface ProviderProps {
  children: ReactNode;
  managers?: () => Manager[];
  initialState?: State<unknown>;
  Controller?: new (props: { gcPolicy: GCInterface }) => Controller;
  gcPolicy?: GCInterface;
  devButton?:
    | 'bottom-right'
    | 'bottom-left'
    | 'top-right'
    | 'top-left'
    | null;
}
```

### initialState: State&lt;unknown\> {#initialState}

<StateType />

Instead of starting with an empty cache, you can provide your own initial state. This can
be useful for testing, or rehydrating the cache state when using server side rendering.

### managers?: () => Manager[] {#managers}

A function that returns the [Managers](./Manager.md) to use. This is the main extensibility point of the provider.

It runs once for each store, so each `DataProvider` gets its own Managers. Define it at module level, and
[add your own Managers](./Manager.md#adding) with [getDefaultManagers()](./getDefaultManagers.md).

Default Production:

```typescript
[new NetworkManager(), new SubscriptionManager(PollingSubscription)];
```

Default Development:

```typescript
[
  new DevToolsManager(),
  new NetworkManager(),
  new SubscriptionManager(PollingSubscription),
];
```

### Controller?: Controller class {#Controller}

This allows you to extend [Controller](./Controller.md) to provide additional functionality.
This might be useful if you have additional actions you want to dispatch to custom [Managers](./Manager.md)

```tsx
import { DataProvider, Controller } from '@data-client/react';
import App from './App';

class MyController extends Controller {
  doSomething = () => {
    console.log('hi');
  };
}

const RealApp = (
  <DataProvider Controller={MyController}>
    <App />
  </DataProvider>
);
```

### gcPolicy?: GCInterface {#gcPolicy}

Removes data from the store once no component uses it and it has gone stale. Defaults to
`new GCPolicy()`.

```tsx
import { DataProvider, GCPolicy } from '@data-client/react';
import App from './App';

const gcPolicy = new GCPolicy({ intervalMS: 60 * 1000 * 10 });

const RealApp = (
  <DataProvider gcPolicy={gcPolicy}>
    <App />
  </DataProvider>
);
```

<GCPolicyOptions />

### devButton

<img src={useBaseUrl('/img/client-logo.svg')} style={{float:'right',width:'40px'}} />

In development, a small button will appear that gives easy access to [browser devtools](../getting-started/debugging.md) if
installed. This option configures where it shows up, or if null will disable it altogether.

`'bottom-right' | 'bottom-left' | 'top-right'| 'top-left' | null` = `'bottom-right'`

```tsx title="Disable button"
import { DataProvider } from '@data-client/react';
import App from './App';

<DataProvider devButton={null}>
  <App/>
</DataProvider>
```

```tsx title="Place in top right corner"
import { DataProvider } from '@data-client/react';
import App from './App';

<DataProvider devButton="top-right">
  <App/>
</DataProvider>
```
