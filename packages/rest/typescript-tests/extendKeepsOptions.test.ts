// extend() keeps every option of the original endpoint that it doesn't replace.
// Each @ts-expect-error line must keep erroring; plain lines must keep compiling.
import { Collection, Entity, RestEndpoint, resource } from '@data-client/rest';

class Item extends Entity {
  id = '';
  title = '';
}
const ItemResource = resource({
  path: '/items/:id',
  schema: Item,
  searchParams: {} as { skip?: number; limit?: number },
  body: {} as { title: string },
});
const { getList } = ItemResource;

/* ---------------- move keeps the item path ---------------- */
for (const list of [
  getList.extend({ schema: { data: new Collection([Item]) } }),
  getList.extend({ dataExpiryLength: 5 }),
] as const) {
  list.move({ id: '1' }, { title: 'x' });
  // @ts-expect-error id is required
  list.move({}, { title: 'x' });
}
getList.extend({ path: '/items/' }).move({ id: '1' }, { title: 'x' });
// chained, and through resource().extend()
getList
  .extend({ path: '/a' })
  .extend({ dataExpiryLength: 5 })
  .move({ id: '1' }, { title: 'x' });
ItemResource.extend({ getList: { path: '/items/' } }).getList.move(
  { id: '1' },
  { title: 'x' },
);
// @ts-expect-error id is required
getList.extend({ path: '/items/' }).move({ title: 'x' });

// without movePath, move uses the list's own path
const plainList = new RestEndpoint({
  path: '/groups/:group',
  schema: new Collection([Item]),
  body: {} as { title: string },
});
plainList.move({ group: 'a' }, { title: 'x' });
plainList.extend({ path: '/teams/:team' }).move({ team: 'a' }, { title: 'x' });
plainList.extend({ dataExpiryLength: 5 }).move({ group: 'a' }, { title: 'x' });
// movePath can be added or replaced
const movable = plainList.extend({
  path: '/teams/:team',
  movePath: '/items/:id',
});
movable.move({ id: '1' }, { title: 'x' });
// @ts-expect-error id is required
movable.move({ team: 'a' }, { title: 'x' });

/* ---------------- body override keeps searchParams ---------------- */
const named = getList.push.extend({ body: {} as { name: string } });
named({ skip: 1 }, { name: 'x' });
named({ name: 'x' });
// @ts-expect-error skip is a number
named({ skip: 'one' }, { name: 'x' });
// @ts-expect-error not a param
named({ page: 1 }, { name: 'x' });
getList.extend({ body: {} as { name: string } })({ skip: 1 });

const search = new RestEndpoint({
  path: '/search/:type',
  method: 'POST',
  searchParams: {} as { q: string },
  body: {} as { title: string },
}).extend({ body: {} as { name: string } });
search({ type: 'a', q: 'hi' }, { name: 'x' });
// @ts-expect-error q is required
search({ type: 'a' }, { name: 'x' });
new RestEndpoint({
  path: '/search',
  method: 'POST',
  searchParams: {} as { q: string } | undefined,
  body: {} as { title: string },
}).extend({ body: {} as { name: string } })({ name: 'x' });

// without declared searchParams, only the path's params are accepted
const OpenResource = resource({ path: '/items/:id', schema: Item });
const openNamed = OpenResource.getList.push.extend({
  body: {} as { name: string },
});
openNamed({ name: 'x' });
// @ts-expect-error not a param
openNamed({ anything: 1 }, { name: 'x' });
new RestEndpoint({ path: '/items/:id', method: 'POST' }).extend({
  body: {} as { name: string },
})({ id: 1 }, { name: 'x' });

/* ---------------- getPage keeps its cursor ---------------- */
const Paged = resource({
  path: '/items/:id',
  schema: Item,
  paginationField: 'cursor',
});
const getPage = Paged.getList.getPage.extend({ path: '/v2/items' });
getPage({ cursor: 'a' });
// @ts-expect-error cursor is required
getPage();
Paged.getList.extend({ path: '/v2/items' }).getPage({ cursor: 'a' });
for (const ownerPage of [
  Paged.getList.getPage.extend({ path: '/owners/:owner/items' }),
  Paged.getList.extend({ path: '/owners/:owner/items' }).getPage,
] as const) {
  ownerPage({ owner: 'x', cursor: 'a' });
  // @ts-expect-error cursor is required
  ownerPage({ owner: 'x' });
}

// the field's name isn't known
declare const field: string;
const Dynamic = resource({
  path: '/items/:id',
  schema: Item,
  paginationField: field,
});
Dynamic.getList.extend({ dataExpiryLength: 5 }).getPage({ cursor: 'a' });
Dynamic.getList.extend({ path: '/v2/items' }).getPage({ cursor: 'a' });
// @ts-expect-error no paginationField
getList.extend({ dataExpiryLength: 5 }).getPage({ cursor: 'a' });

// the field may not be set
declare const maybeField: 'cursor' | undefined;
const maybePaged = new RestEndpoint({
  path: '/items',
  schema: new Collection([Item]),
  paginationField: maybeField,
});
// @ts-expect-error getPage may be undefined
maybePaged.extend({ dataExpiryLength: 5 }).getPage({ cursor: 'a' });
const MaybePaged = resource({
  path: '/items/:id',
  schema: Item,
  paginationField: maybeField,
});
// @ts-expect-error getPage may be undefined
MaybePaged.getList.extend({ dataExpiryLength: 5 }).getPage({ cursor: 'a' });

/* ---------------- a searchParam that the new path types ---------------- */
const after = getList.extend({ path: '/items/after/:skip' });
after.push({ skip: 'one' }, { title: 'x' });
after.push({ skip: 'one', limit: 1 }, { title: 'x' });
// @ts-expect-error skip is required by the path
after.push({ limit: 1 }, { title: 'x' });
after.extend({ dataExpiryLength: 5 }).push({ skip: 'one' }, { title: 'x' });

// push after a path override still accepts any param by default
OpenResource.getList
  .extend({ path: '/owners/:owner' })
  .push({ owner: 'bob', anything: 1 }, { title: 'x' });

/* ---------------- path override keeps the body ---------------- */
for (const change of [
  ItemResource.update.extend({ path: '/v2/items/:id' }),
  ItemResource.partialUpdate.extend({ path: '/v2/items/:id' }),
]) {
  change({ id: '1' }, { title: 'x' });
  // @ts-expect-error title is a string
  change({ id: '1' }, { title: 1 });
  // @ts-expect-error body is required
  change({ id: '1' });
}

/* ---------------- a required body stays required ---------------- */
getList.push.extend({ path: '/items' })({ title: 'x' });
// @ts-expect-error body is required
getList.push.extend({ path: '/items' })();
// @ts-expect-error body is required
getList.extend({ path: '/items' }).push();
// @ts-expect-error body is required
getList.extend({ dataExpiryLength: 5 }).push({ skip: 1 });

/* ---------------- method alone keeps the arguments ---------------- */
getList.push.extend({ method: 'PUT' })({ skip: 1 }, { title: 'x' });
ItemResource.update.extend({ method: 'OPTIONS' })({ id: 1 }, { title: 'x' });
// @ts-expect-error body is required
ItemResource.update.extend({ method: 'DELETE' })({ id: 1 });
const deleteMany = getList.extend({
  method: 'DELETE',
  body: {} as { ids: string[] },
});
deleteMany({ skip: 1 }, { ids: ['1'] });
// @ts-expect-error body is required
deleteMany({ skip: 1 });
getList.extend({ method: 'DELETE', body: undefined })({ skip: 1 });

// also on getPage
const queryPage = new RestEndpoint({
  path: '/query',
  method: 'POST',
  schema: new Collection([Item]),
  body: {} as { filter: string },
  paginationField: 'cursor',
}).getPage.extend({ path: '/v2/query' });
queryPage({ cursor: 'a' }, { filter: 'x' });

/* ---------------- a searchParam that was in the path for one override ---------------- */
const Tagged = resource({
  path: '/items/:id',
  schema: Item,
  paginationField: 'cursor',
  searchParams: {} as { tag: string },
  body: {} as { title: string },
});
const tagged = Tagged.getList
  .extend({ path: '/:tag' })
  .extend({ path: '/list' });
tagged({ tag: 'x' });
tagged.push({ tag: 'x' }, { title: 'x' });
tagged.getPage({ cursor: 'a', tag: 'x' });
// @ts-expect-error tag is required
tagged({});
// @ts-expect-error tag is required
tagged.push({}, { title: 'x' });
// @ts-expect-error tag is required
tagged.getPage({ cursor: 'a' });
const undeclared = resource({ path: '/items/:id', schema: Item })
  .getList.extend({ path: '/files/*file' })
  .extend({ path: '/list' });
// @ts-expect-error no searchParams are declared
undeclared({ color: 1 });
