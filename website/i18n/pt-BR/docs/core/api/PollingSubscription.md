---
title: PollingSubscription
sidebar_label: PollingSubscription
---

import ProviderManagers from '../shared/_provider_managers.mdx';

Dispara uma action `fetch` no menor intervalo entre todas as subscriptions deste
resource.

- Pausa quando está offline.
- Faz fetch imediatamente quando o status online retorna.
- Na primeira subscription, faz fetch quando os dados têm um intervalo de idade. Se os dados forem mais antigos, faz fetch imediatamente.

::::react

:::info[React Native]

O polling usa timers do JavaScript. No Android, o React Native os interrompe enquanto o app está em segundo plano, exceto durante
tarefas headless JS. No iOS, eles rodam até o iOS suspender o app, o que acontece logo depois que ele sai da tela, a menos que um
modo de segundo plano (como áudio ou localização) o mantenha em execução. Um poll que venceu roda uma vez quando o app volta.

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

## Actions despachadas {#dispatched-actions}

- 'rdc/fetch'

> #### Nota:
>
> Isso já é usado por padrão pelo :react[`DataProvider`]:vue[`DataClientPlugin`].
