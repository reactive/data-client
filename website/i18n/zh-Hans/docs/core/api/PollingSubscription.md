---
title: PollingSubscription
sidebar_label: PollingSubscription
---

import ProviderManagers from '../shared/_provider_managers.mdx';

会以该资源所有订阅中的最小间隔派发 `fetch` action。

- 离线时暂停。
- 恢复在线时立即获取。
- 首次订阅时，在数据经过一个轮询间隔后获取。如果数据更旧，则立即获取。

::::react

:::info[React Native]

轮询使用 JavaScript 定时器。在 Android 上，应用处于后台时 React Native 会停止它们，headless JS 任务期间除外。
在 iOS 上，它们会一直运行到 iOS 挂起应用为止；除非有后台模式（如音频或定位）让应用保持运行，否则应用离开屏幕后很快就会被挂起。
已到期的轮询会在应用返回时执行一次。

:::

::::

:::info implements

`PollingSubscription` 实现了 [Subscription](./SubscriptionManager.md#subscription)

:::

<ProviderManagers imports={['NetworkManager', 'SubscriptionManager', 'PollingSubscription']}>

```ts
const managers = () => [
  new NetworkManager(),
  new SubscriptionManager(PollingSubscription),
];
```

</ProviderManagers>

## 派发的 Actions {#dispatched-actions}

- 'rdc/fetch'

> #### 注意：
>
> :react[`DataProvider`]:vue[`DataClientPlugin`] 默认已经使用了它。
