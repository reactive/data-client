# Next Breaking Release TODO

Type and API cleanups deferred because they would break users or mixed package versions in a minor release. Do them in the next release that already breaks compatibility and requires matching `@data-client/*` versions, and list each in that release's blog migration guide.

## Entity `pk()` args

[#4149](https://github.com/reactive/data-client/pull/4149) made Entity classes assignable to `EntityInterface` without breaking anyone, using two compatibility shims.

- **Plain `Entity.pk` declaration**: `packages/endpoint/src/schemas/Entity.ts` declares `static pk` with method syntax (`{ pk(...): ... }['pk']`) so subclass overrides that type `args?: any[]` still compile. Replace it with a plain function type taking `args?: readonly any[]`.
  - Breaks: `static pk()` overrides that annotate `args` as a mutable array. Migration: change the annotation to `readonly any[]` (the v0.19 blog already recommends this).
- **Readonly `args` in endpoint's `EntityInterface`**: `packages/endpoint/src/interface.ts` still declares `pk(..., args: any[])`, while normalizr's `EntityInterface` takes `readonly any[]`. Make them match, or have endpoint re-export normalizr's.
  - Breaks: Entity subclasses with a mutable-`args` `static pk()` override assigned to endpoint's `EntityInterface`.

## Vue `createDataClient` export

`@data-client/vue` exports `createDataClient()` and its `ProvidedDataClient` return type, but they are `DataClientPlugin` internals (marked `@deprecated` in `packages/vue/src/providers/createDataClient.ts`). `ProvideOptions` stays public since it types the plugin options; only its `app` field is internal.

- **Stop exporting `createDataClient` and `ProvidedDataClient`** from `packages/vue/src/providers/index.ts`, drop `app` from `ProvideOptions` (pass it to `createDataClient` separately), remove the now-unused `provide()` branch for calls outside the plugin, and type `DataClientPlugin.install()` as returning `void` so `ProvidedDataClient` isn't reachable through it.
  - Decide first: that `provide()` branch is the only way to scope a separate store to a component subtree (calling `createDataClient()` in a component's `setup()` shadows the app-level store for its descendants, like nesting `DataProvider` in React). Either drop subtree scoping on purpose, or keep it as a small supported composable.
  - Breaks: code that calls `createDataClient()` directly or imports `ProvidedDataClient`. Migration: install the store with `app.use(DataClientPlugin, options)` and read the controller with `useController()`.

## Vue `waitForNextUpdate()`

`renderDataCompose()` from `@data-client/vue/test` still returns `waitForNextUpdate()`, marked `@deprecated` in `packages/vue/src/test/renderDataCompose.ts`. It resolves silently after a 1 second cap, so tests can pass while still suspended.

- **Remove `waitForNextUpdate`** from `renderDataCompose()`'s return value, along with the `resolveNextUpdate` bookkeeping in its test component.
  - Breaks: tests that destructure or call `waitForNextUpdate()`. Migration: `await result` for a Promise result; after changing props or calling the controller, `await allSettled()`.

## React Native 0.80

`@data-client/endpoint` and `@data-client/rest` ship React Native builds ([#4595](https://github.com/reactive/data-client/pull/4595)) only for `consistentSerialize.native.ts` and `paramsToString.native.ts`, which catch `URLSearchParams.sort()` throwing before React Native 0.80 (REACT-24).

- **Delete both `.native.ts` files**, and the native builds and `react-native` export conditions of endpoint and rest.
  - Breaks: React Native 0.79 and older throw on RestEndpoint URLs with search params. Migration: React Native 0.80 or later.

## Collection's deleted-entity check

[#4487](https://github.com/reactive/data-client/pull/4487) added `delegate.INVALID` to the normalize delegate. Since endpoint can run with an older `@data-client/normalizr`, `deletedIndexes()` in `packages/endpoint/src/schemas/Collection.ts` returns early when the delegate lacks it, so re-adding a deleted item still shows it twice there.

- **Remove the `if (!delegate.INVALID)` early return** and its "without delegate.INVALID" test.
  - Breaks: endpoint with `@data-client/normalizr` older than 0.19, which would then drop refs to entities that were never stored. Migration: install matching `@data-client/*` versions.

## Old Claude Code plugin names

[#4410](https://github.com/reactive/data-client/pull/4410) merged the `core`, `react`, `vue` and `migrations` plugins into one `data-client` plugin. `.claude-plugin/marketplace.json` keeps the old names as copies of `data-client` (`.claude-plugin/marketplace.test.mjs` keeps them in lockstep) so existing installs keep updating.

- **Remove the `core`, `react`, `vue` and `migrations` entries** from `.claude-plugin/marketplace.json`, along with their lockstep test in `.claude-plugin/marketplace.test.mjs`.
  - Breaks: Claude Code users who still have an old plugin name installed stop getting updates. Migration: `claude plugin install data-client@data-client`, then uninstall the old one.

## Endpoint data types in `useFetch()` and `getResponse()`

[#4718](https://github.com/reactive/data-client/pull/4718) added `EndpointData` and `EndpointDataNullable` as the one owner of how endpoint data is typed, and an ESLint rule that forbids hand-written `E['schema']` conditionals in core, react and vue. A few sites keep the old inline conditional, behind `eslint-disable no-restricted-syntax`, because changing them breaks users' explicit annotations.

- **React `useFetch()`** (`packages/react/src/hooks/useFetch.ts` and `.native.ts`): return `UsablePromise<EndpointData<E>>` and `UsablePromise<EndpointDataNullable<E>> | undefined`. TypeScript does not treat a wrapper around the alias as assignable to the old deferred conditional.
  - Breaks: generic wrappers whose return type spells out the old conditional. Migration: annotate with `UsablePromise<EndpointData<E>>`.
- **Vue `useFetch()` with nullable args** (`packages/vue/src/consumers/useFetch.ts`): pairs `ResolveType<E>` with `DenormalizeNullable`, which no other API does. Pick `EndpointData` or `EndpointDataNullable`.
  - Breaks: code relying on the current pairing. Migration: none for most users; annotations that spell out the type change.
- **Non-callable endpoint objects with no schema**: `EndpointDataNullable` gives `any` (what `useCache()` always returned). Consider `unknown`.
  - Breaks: code using that `any` without narrowing. Migration: narrow or cast the value.
