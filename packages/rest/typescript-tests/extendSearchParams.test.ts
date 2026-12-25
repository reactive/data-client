// extend({ path }) keeps the searchParams an endpoint already declared.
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

/* ---------------- path override keeps searchParams ---------------- */
const getList = ItemResource.getList.extend({ path: '/items/' });
export const lists = [
  getList({ skip: 1 }),
  // every declared param is optional
  getList(),
];
// @ts-expect-error skip is a number
getList({ skip: 'one' });
// @ts-expect-error not a param
getList({ page: 1 });

// with another option in the same call
ItemResource.getList.extend({
  path: '/items/',
  schema: { data: new Collection([Item]), count: 0 },
})({ limit: 10 });

// joined with the new path's params
const byOwner = ItemResource.getList.extend({ path: '/owners/:owner/items' });
byOwner({ owner: 'bob' });
byOwner({ owner: 'bob', skip: 1 });
// @ts-expect-error owner is required
byOwner({ skip: 1 });

// a searchParam that becomes a path param takes the path's type
const bySkip = ItemResource.getList.extend({ path: '/items/after/:skip' });
bySkip({ skip: 'one', limit: 1 });
// @ts-expect-error skip is required by the path
bySkip({ limit: 1 });

// also in a union
const byKind = new RestEndpoint({
  path: '/items',
  searchParams: {} as { kind: 'a'; a: number } | { kind: 'b'; b: number },
}).extend({ path: '/items/:kind' });
byKind({ kind: 'a', a: 1 });
byKind({ kind: 'b', b: 1 });
// @ts-expect-error a or b is required
byKind({ kind: 'b' });

// through every form of extend()
ItemResource.extend('getList', { path: '/items/' }).getList({ skip: 1 });
ItemResource.extend('mine', { path: '/mine' }).mine();
ItemResource.extend({ getList: { path: '/items/' } }).getList({ skip: 1 });
ItemResource.extend(Base => ({
  search: Base.getList.extend({ path: '/search' }),
})).search({ skip: 1 });
getList.extend({ path: '/v2/items' }).extend({ dataExpiryLength: 5 })({
  skip: 1,
});
getList.paginated('cursor')({ skip: 1, cursor: 'next' });

// getList.push sends the same searchParams
const create = ItemResource.getList.push.extend({ path: '/owners/:owner' });
create({ owner: 'bob', skip: 1 }, { title: 'hi' });
create({ owner: 'bob' }, { title: 'hi' });
// @ts-expect-error not a param
create({ owner: 'bob', page: 1 }, { title: 'hi' });

/* ---------------- required searchParams stay required ---------------- */
const search = new RestEndpoint({
  path: '/search/:type',
  searchParams: {} as { q: string },
});
const searchAll = search.extend({ path: '/search' });
searchAll({ q: 'hi' });
// @ts-expect-error q is required
searchAll();
// @ts-expect-error old path's param is gone
searchAll({ q: 'hi', type: 'user' });

// unless the params as a whole were declared optional
const maybeSearch = new RestEndpoint({
  path: '/search',
  searchParams: {} as { q: string } | undefined,
}).extend({ path: '/v2/search' });
maybeSearch();
maybeSearch({ q: 'hi' });
// @ts-expect-error q is required
maybeSearch({});
const maybeAll = new RestEndpoint({
  path: '/search/:type',
  searchParams: {} as { q: string } | undefined,
}).extend({ path: '/search' });
maybeAll();
maybeAll({ q: 'hi' });
const maybeSave = new RestEndpoint({
  path: '/search',
  method: 'POST',
  searchParams: {} as { q: string } | undefined,
  body: {} as { title: string },
}).extend({ path: '/v2/search' });
maybeSave({ title: 'x' });
maybeSave({ q: 'hi' }, { title: 'x' });

/* ---------------- options are typed with the kept searchParams ---------------- */
ItemResource.getList.extend({
  path: '/owners/:owner/items',
  process(value, params) {
    const s: number | undefined = params.skip;
    const o: string | number = params.owner;
    // @ts-expect-error old path's param is gone
    params.id;
    return [s, o];
  },
});
ItemResource.getList.extend({
  path: '/owners/:owner/items',
  getOptimisticResponse(snap, params) {
    const s: number | undefined = params.skip;
    return [{ id: `${params.owner}${s}` }];
  },
});
ItemResource.extend({
  getList: {
    path: '/items/',
    process(value, params) {
      const s: number | undefined = params?.skip;
      // @ts-expect-error not any
      const notAny: string | undefined = params?.skip;
      return s ?? notAny;
    },
  },
});

/* ---------------- searchParams in the same call replace them ---------------- */
const replaced = ItemResource.getList.extend({
  path: '/items/',
  searchParams: {} as { page: number },
});
replaced({ page: 1 });
// @ts-expect-error skip was replaced
replaced({ page: 1, skip: 1 });

const cleared = search.extend({
  path: '/recent/:type',
  searchParams: undefined,
  process(value, params) {
    return params.type;
  },
});
cleared({ type: 'user' });
// @ts-expect-error q was cleared
cleared({ type: 'user', q: 'hi' });

// also when the path stays the same
const typeOnly = search.extend({ searchParams: undefined });
typeOnly({ type: 'user' });
// @ts-expect-error type is required by the path
typeOnly();
// @ts-expect-error q was cleared
typeOnly({ type: 'user', q: 'hi' });

// a mutation without any params: callbacks get (snap, body)
ItemResource.getList.push.extend({
  path: '/items/import',
  searchParams: undefined,
  body: {} as { title: string },
  getOptimisticResponse(snap, body) {
    return { id: 'new', title: body.title };
  },
});

/* ---------------- endpoints that never declared searchParams ---------------- */
// getList accepts any param by default, but its new path only accepts its own
const OpenResource = resource({ path: '/items/:id', schema: Item });
OpenResource.getList({ anything: 1 });
const openByOwner = OpenResource.getList.extend({ path: '/owners/:owner' });
openByOwner({ owner: 'bob' });
// @ts-expect-error not a param
openByOwner({ owner: 'bob', anything: 1 });
OpenResource.getList.extend({ path: '/files/*path' })({ path: ['a', 'b'] });

const get = new RestEndpoint({ path: '/items/:id' });
get.extend({ path: '/items' })();
// @ts-expect-error not a param
get.extend({ path: '/items' })({ anything: 1 });

// declared params can be open-ended
const filtered = new RestEndpoint({
  path: '/items/:id',
  searchParams: {} as { sort?: 'asc'; [filter: string]: string | undefined },
}).extend({ path: '/items' });
filtered({ sort: 'asc', color: 'red' });
// @ts-expect-error not a sort
filtered({ sort: 'up' });
const ByAny = resource({
  path: '/items/:id',
  schema: Item,
  searchParams: {} as Record<string, string>,
});
ByAny.getList.extend({ path: '/all' })({ color: 'red' });
// @ts-expect-error a string
ByAny.getList.extend({ path: '/all' })({ color: 1 });
// the new path's params keep their own types
ByAny.getList.extend({ path: '/teams/:team' })({ team: 5, color: 'red' });
ByAny.getList.extend({ path: '/files/*file' })({ file: ['a', 'b'] });
// @ts-expect-error team is required
ByAny.getList.extend({ path: '/teams/:team' })({ color: 'red' });
// named params stay next to an index signature
const named = new RestEndpoint({
  path: '/items/:id',
  searchParams: {} as {
    q: string;
    sort?: 'asc';
    [filter: string]: string | undefined;
  },
}).extend({ path: '/teams/:team' });
named({ team: 5, q: 'hi', sort: 'asc', color: 'red' });
named({ team: 5, q: 'hi' });
// @ts-expect-error q is required
named({ team: 5 });
// @ts-expect-error not a sort
named({ team: 5, q: 'hi', sort: 'up' });
// wider than the params getList accepts by default
resource({
  path: '/items/:id',
  schema: Item,
  searchParams: {} as Record<string, string | string[]> | undefined,
}).getList.extend({ path: '/all' })({ tags: ['a'] });
