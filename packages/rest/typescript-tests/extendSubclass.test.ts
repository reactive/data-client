// Subclasses that set options as members keep compiling and extending.
import {
  Collection,
  Entity,
  resource,
  RestEndpoint,
  RestGenerics,
} from '@data-client/rest';

class Item extends Entity {
  id = '';
  title = '';
}
class PagedEndpoint<O extends RestGenerics = any> extends RestEndpoint<O> {
  paginationField = 'cursor';
}
class MovableEndpoint<O extends RestGenerics = any> extends RestEndpoint<O> {
  readonly movePath = '/items/:id' as const;
}

for (const Endpoint of [PagedEndpoint, MovableEndpoint]) {
  const { getList } = resource({
    path: '/items/:id',
    schema: Item,
    searchParams: {} as { skip?: number },
    Endpoint,
  });
  getList.extend({ path: '/items/' })({ skip: 1 });
  // @ts-expect-error skip is a number
  getList.extend({ path: '/items/' })({ skip: 'one' });
}

// extend() knows the subclass sets them, though not which param it is
const list = new PagedEndpoint({
  path: '/items',
  schema: new Collection([Item]),
}).extend({ path: '/v2/items' });
list.getPage({ cursor: 'a' });

// `move` uses the subclass's movePath, not the new path
const { move } = new MovableEndpoint({
  path: '/items',
  schema: new Collection([Item]),
})
  .extend({ path: '/teams/:team' })
  .extend({ dataExpiryLength: 5 });
move({ id: '1' }, { title: 'x' });
// @ts-expect-error movePath has no team
move({ team: 'a' }, { title: 'x' });
