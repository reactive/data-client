import { Collection, Entity } from '@data-client/endpoint';
import { normalize } from '@data-client/normalizr';

import RestEndpoint from '../RestEndpoint';

class Todo extends Entity {
  id = '';
}
const getTodos = new RestEndpoint({
  path: '/todos',
  searchParams: {} as { cursor?: string },
  paginationField: 'cursor',
  schema: new Collection([Todo]),
});
const at = (t: number) => ({ date: t, expiresAt: Infinity, fetchedAt: t });
const firstPage = [{ id: '1' }, { id: '2' }];
const list = (state: any) => state.entities[getTodos.schema.key]['{}'];

describe('getPage responses older than the stored list', () => {
  // load more starts at 10; a refetch of the first page starts at 20 and lands first
  const refetched = (page: any[]) =>
    normalize(
      getTodos.schema,
      page,
      [{}],
      normalize(getTodos.schema, firstPage, [{}], undefined, at(0)),
      at(20),
    );

  it('still appends the page', () => {
    const state = normalize(
      getTodos.getPage.schema,
      [{ id: '3' }, { id: '4' }],
      [{ cursor: '2' }],
      refetched(firstPage),
      at(10),
    );
    expect(list(state)).toEqual(['1', '2', '3', '4']);
  });

  it('skips items the newer list already has', () => {
    // an item was created at the top, pushing 2 onto the next page
    const state = normalize(
      getTodos.getPage.schema,
      [{ id: '2' }, { id: '3' }],
      [{ cursor: '1' }],
      refetched([{ id: '0' }, ...firstPage]),
      at(10),
    );
    expect(list(state)).toEqual(['0', '1', '2', '3']);
  });
});

describe('getPage of a list that sends a body', () => {
  const fetchResponse = jest.fn((url: any, init: any) =>
    Promise.resolve(
      new Response('[]', { headers: { 'content-type': 'application/json' } }),
    ),
  );
  const search = new RestEndpoint({
    path: '/teams/:team/search',
    method: 'POST',
    body: {} as { filter: string },
    paginationField: 'cursor',
    schema: new Collection([Todo], {
      argsKey: (
        { team }: { team: string },
        { filter }: { filter: string },
      ) => ({
        team,
        filter,
      }),
    }),
    fetchResponse,
  });
  const pageArgs = [{ team: 'a', cursor: '2' }, { filter: 'new' }] as const;

  it('sends the cursor and body, with the key of the list', async () => {
    await search.getPage(...pageArgs);
    const [url, init] = fetchResponse.mock.calls[0];
    expect(url).toBe('/teams/a/search?cursor=2');
    expect(init.body).toBe('{"filter":"new"}');
    expect(search.getPage.key(...pageArgs)).toBe('POST /teams/a/search');
  });

  it('adds to the list with the same body', () => {
    const listArgs = [{ team: 'a' }, { filter: 'new' }];
    const state = normalize(
      search.getPage.schema,
      [{ id: '3' }],
      pageArgs,
      normalize(search.schema, [{ id: '1' }], listArgs, undefined, at(0)),
      at(10),
    );
    expect(Object.values(state.entities[search.schema.key] as any)).toEqual([
      ['1', '3'],
    ]);
  });
});
