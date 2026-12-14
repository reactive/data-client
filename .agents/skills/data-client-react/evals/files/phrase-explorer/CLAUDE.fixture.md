# Phrase Explorer

A web app for building phrases word by word. The list beside the editor shows the words people most often add next.

- `npx tsc --noEmit` checks types. There are no tests yet.
- `src/resources/` Reactive Data Client endpoints. Async data goes through Data Client, even with no server. Read the matching `data-client-*` skill before writing, changing or debugging code that loads or changes data.
- `src/api/` network clients. The corpus API allows one request every 2.5 s per token; every corpus request goes through `pacedCorpus`.
- The web build pre-renders every page at build time (static export), where nobody is signed in. Never `useSuspense` in a page during static export.
- `src/context/storage.ts` is the only code that touches `localStorage`.
