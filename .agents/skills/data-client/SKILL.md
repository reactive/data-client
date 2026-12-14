---
name: data-client
description: "Load first for any change to an app built on Reactive Data Client (@data-client/*) that reads, shows, saves or tests its data: anything on screen that displays loaded data, sign-in and account changes, derived lists or rankings, prefetching, and tests or reviews of that code. Requests rarely name Data Client: check whether the data they touch comes from it. Also to add it to an app. Not for styling, formatting or input handling."
license: Apache 2.0
---

# Reactive Data Client

It's set up when `package.json` has `@data-client/react` or `@data-client/vue` and the source wraps the app in
`DataProvider` (React) or installs `DataClientPlugin` (Vue); search the source for them.

## Not set up yet

Read `../data-client-setup/SKILL.md` (next to this one) and follow it. It isn't loaded on its own because it runs
installs; the user asking to add or use Data Client in this app is the go-ahead. If they only asked about Data
Client, answer and offer to set it up instead.

To only swap an HTTP client (axios, fetch, ky, superagent, got) for `@data-client/rest` endpoints, without a provider
or store changes, follow `../data-client-setup/references/data-client-rest-setup.md` instead.

## Set up

Data Client keeps three layers apart. Define the data first, then bind it. Anything derived from Data Client data alone
belongs in the data definition, even when it combines several sources (for example, an endpoint whose function calls
the others); a component names its data in one hook's args (`null` for "not now") and computes only
what needs its own state. Deriving Data Client data in a component or hook, or fetching from an effect, means the
definition is missing something.

Put each part of the work in its layer and load that layer's skill. One task can need several.

- **Data definition**, which does not depend on a view framework: one definition, many uses. Schemas declare the data
  model (nouns). Endpoints are the API definition: the operations on that data model (verbs).
- **Runtime in the view framework**. Hooks bind the data to the component that renders it.
- **Runtime outside the view framework**. Managers orchestrate global side effects: they bridge the store to the rest
  of the world, as `useEffect` bridges a component to what is outside React.

| Layer | Work | Skill | Package |
|-------|------|-------|---------|
| Data definition: data model | Entities, `Collection`, `Union`, `Query`, normalization. Every shape of data, also one no response has: joined across endpoints, derived, or accumulated from responses | `data-client-schema` | `endpoint` |
| Data definition: API definition | REST endpoints: `resource()`, `RestEndpoint` | `data-client-rest` | `rest` |
| Runtime in the view framework: React | Hooks: `useSuspense`, `useController`, `useLive`, `DataProvider` | `data-client-react` | `react` |
| Runtime in the view framework: Vue | Composables: `useSuspense`, `useController`, `DataClientPlugin` | `data-client-vue` | `vue` |
| Runtime outside the view framework | Managers: WebSockets, SSE, polling, global side effects. A Manager moves data into and out of the store; the schema defines the data's shape | `data-client-manager` | `core` |

These skills cross the layers:

| Work | Skill | Package |
|------|-------|---------|
| Tests | `data-client-react-testing` or `data-client-vue-testing` | `react` or `vue` |
| Make data loading, navigation or mutations faster; the performance pass after a migration | `data-client-performance` | `react` |

If a skill isn't available by name but its package is installed, run `npx --no data-client-skills` (`pnpm exec`,
`yarn`) from the project root, which links the skills the installed packages ship into the project's skill folder,
then read `.claude/skills/<skill>/SKILL.md`.

To add a protocol the app doesn't depend on yet, move axios or fetch calls to REST endpoints, write GraphQL queries or
wrap async functions, follow its guide in `data-client-setup` (`../data-client-setup/references/`):
`data-client-rest-setup.md`, `data-client-graphql-setup.md` or `data-client-endpoint-setup.md`, installing only packages
the app lacks. They
aren't loaded by name.

If a skill named here isn't installed, follow [Installing a missing skill](references/install.md).
