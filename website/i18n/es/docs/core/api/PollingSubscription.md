---
title: PollingSubscription
sidebar_label: PollingSubscription
---

import ProviderManagers from '../shared/_provider_managers.mdx';

Despachará una acción `fetch` con el intervalo mínimo de todas las suscripciones a este
recurso.

- Se pausa cuando no hay conexión.
- Obtiene los datos de inmediato cuando se recupera la conexión.
- Obtiene los datos de inmediato para cualquier suscripción nueva.

::::react

:::info[React Native]

El polling usa temporizadores de JavaScript. En Android, React Native los detiene mientras la app está en segundo plano, salvo durante
las tareas JS headless. En iOS, se ejecutan hasta que iOS suspende la app, lo cual ocurre poco después de que sale de la pantalla a menos que
un modo en segundo plano (como audio o ubicación) la mantenga en ejecución. Un sondeo que ya estaba pendiente se ejecuta una vez cuando la app vuelve.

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

## Acciones despachadas {#dispatched-actions}

- 'rdc/fetch'

> #### Nota:
>
> :react[`DataProvider`]:vue[`DataClientPlugin`] ya lo usa por defecto.
