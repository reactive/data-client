---
'@data-client/rest': patch
---

Fix [getPage](https://dataclient.io/rest/api/RestEndpoint#getpage) on lists that send a `body`

```ts
const search = new RestEndpoint({
  path: '/teams/:team/search',
  method: 'POST',
  body: {} as { filter: string },
  schema: new Collection([Item]),
  paginationField: 'cursor',
});
ctrl.fetch(search.getPage, { team: 'a', cursor: '2' }, { filter: 'new' });
```

This threw `Missing parameters: team`. The `body` was dropped when finding the list that the page belongs to, so
`Collection`'s `argsKey` did not receive it either.
