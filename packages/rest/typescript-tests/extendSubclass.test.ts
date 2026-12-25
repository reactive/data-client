// Subclasses that set options as members keep compiling and extending.
import {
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
