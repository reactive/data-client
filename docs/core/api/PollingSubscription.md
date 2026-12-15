---
title: PollingSubscription
sidebar_label: PollingSubscription
---

import ProviderManagers from '../shared/_provider_managers.mdx';

Will dispatch a `fetch` action at the minimum interval of all subscriptions to this
resource.

- Pauses when offline.
- Immediately fetches when online status returns.
- On the first subscription, fetches when the data is one interval old. If the data is older, fetches at once.

::::react

:::info[React Native]

Polling uses JavaScript timers. On Android, React Native stops them while the app is in the background, except during
headless JS tasks. On iOS, they run until iOS suspends the app, which happens soon after it leaves the screen unless a
background mode (such as audio or location) keeps it running. A poll that came due runs once when the app returns.

:::

::::

:::info implements

`PollingSubscription` implements [Subscription](./SubscriptionManager.md#subscription)

:::

<ProviderManagers imports={['NetworkManager', 'SubscriptionManager', 'PollingSubscription']}>

```ts
const managers = () => [
  new NetworkManager(),
  new SubscriptionManager(PollingSubscription),
];
```

</ProviderManagers>

## Dispatched Actions

- 'rdc/fetch'

> #### Note:
>
> This is already used by :react[`DataProvider`]:vue[`DataClientPlugin`] by default.
