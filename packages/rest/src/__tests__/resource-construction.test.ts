import {
  Entity,
  PolymorphicInterface,
  schema,
  Union,
  Query,
} from '@data-client/endpoint';
import type { DefaultArgs } from '@data-client/endpoint';
import {
  CacheProvider,
  useCache,
  useController,
  Controller,
  useSuspense,
  useQuery,
} from '@data-client/react';
import { makeRenderDataClient, act } from '@data-client/test';
import nock, { ReplyHeaders } from 'nock';

import resource from '../resource';
import RestEndpoint, { RestGenerics } from '../RestEndpoint';

describe('resource()', () => {
  const renderDataClient: ReturnType<typeof makeRenderDataClient> =
    makeRenderDataClient(CacheProvider);
  let mynock: nock.Scope;

  class User extends Entity {
    readonly id: number | undefined = undefined;
    readonly username: string = '';
    readonly email: string = '';
    readonly isAdmin: boolean = false;
    readonly group: string = '';

    pk() {
      return this.id?.toString();
    }
  }
  class MyEndpoint<O extends RestGenerics = any> extends RestEndpoint<O> {
    parseResponse(response: Response): Promise<any> {
      return super.parseResponse(response);
    }

    getRequestInit(body: any) {
      if (typeof body === 'object') {
        return super.getRequestInit({ ...body, email: 'always@always.com' });
      }
      return super.getRequestInit(body);
    }

    additional = 5;
  }

  const UserResource = resource({
    path: 'http\\://test.com/groups/:group/users/:id',
    schema: User,
    Endpoint: MyEndpoint,
  });

  const userPayload = {
    id: 5,
    username: 'ntucker',
    email: 'bob@vila.com',
    isAdmin: true,
  };

  let errorSpy: jest.SpyInstance;
  beforeAll(() => {
    errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterAll(() => {
    errorSpy.mockRestore();
  });
  beforeEach(() => {
    nock(/.*/)
      .persist()
      .defaultReplyHeaders({
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      })
      .get(`/groups/five/users/${userPayload.id}`)
      .reply(200, userPayload)
      .get(`/groups/five/users`)
      .reply(200, [userPayload])
      .options(/.*/)
      .reply(200);
    mynock = nock(/.*/).defaultReplyHeaders({
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json',
    });
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it('can override endpoint options', async () => {
    const UserResourceBase = resource({
      path: 'http\\://test.com/groups/:group/users/:id',
      schema: User,
    });
    // @ts-expect-error
    UserResourceBase.getList.getPage.paginationField;
    const UserResource = UserResourceBase.extend('getList', {
      path: ':blob',
      searchParams: {} as { isAdmin?: boolean },
      paginationField: 'cursor',
      getOptimisticResponse(snap, params) {
        params.isAdmin;
        params.blob;
        // @ts-expect-error
        params.nothere;
        return [] as User[];
      },
      process(users: User[]) {
        if (!Array.isArray(users)) return users;
        return users.slice(0, 7);
      },
    })
      .extend('partialUpdate', {
        getOptimisticResponse(snap, params, body) {
          params.id;
          params.group;
          // @ts-expect-error
          params.nothere;
          return {
            id: params.id,
            ...body,
          };
        },
      })
      .extend('delete', {
        getOptimisticResponse(snap, params) {
          return params;
        },
      })
      .extend('justget', {})
      .extend('current', {
        path: '/current',
        searchParams: {} as { isAdmin?: boolean },
      })
      .extend('toggleAdmin', {
        path: '/toggle/:id',
        method: 'POST',
        body: undefined,
      });

    () => UserResource.getList({ blob: '5', isAdmin: true });
    () =>
      UserResource.getList.getPage({
        blob: '5',
        isAdmin: true,
        cursor: 'next',
      });
    () => UserResource.getList.getPage({ blob: '5', cursor: 'next' });
    () =>
      // @ts-expect-error
      UserResource.getList.getPage({ blob: '5', isAdmin: true });
    () =>
      // @ts-expect-error
      UserResource.getList.getPage({
        cursor: 'next',
        isAdmin: true,
      });
    () => UserResource.get({ group: '1', id: '5' });
    () => UserResource.getList.push({ blob: '5' }, { username: 'bob' });
    () =>
      UserResource.getList.push(
        { blob: '5', isAdmin: true },
        { username: 'bob' },
      );
    () =>
      UserResource.getList.push(
        { blob: '5', isAdmin: false },
        { username: 'bob' },
      );
    // @ts-expect-error
    () => UserResource.getList.push({ group: 'bob' }, { username: 'bob' });
    () => UserResource.get({ id: 'hi', group: 'group' });
    () => UserResource.justget({ group: 'blob', id: '5' });
    // @ts-expect-error
    () => UserResource.justget({ id: '5' });
    () => UserResource.current();
    () => UserResource.current({ isAdmin: true });
    () => UserResource.toggleAdmin({ id: '5' });
    () => {
      // @ts-expect-error - POST should make this have sideEffect true
      const DONOTUSE: false = UserResource.toggleAdmin.sideEffect;
    };
    // @ts-expect-error
    () => UserResource.justget({ id: '5' });

    mynock.get(`/current`).reply(200, {
      id: 5,
      username: 'bob',
      email: 'bob@bob.com',
      isAdmin: false,
    });

    const { result, waitForNextUpdate, controller } = renderDataClient(() => {
      return useSuspense(UserResource.current);
    });
    await waitForNextUpdate();
    expect(result.current.email).toBe('bob@bob.com');
    // @ts-expect-error
    expect(result.current.notexist).toBeUndefined();

    mynock.post(`/5`).reply(200, (uri, body) => ({
      id: 10,
      username: 'bob',
      email: 'bob@bob.com',
      ...(body as any),
    }));

    const user = await controller.fetch(
      UserResource.getList.push,
      { blob: '5' },
      { username: 'newbob' },
    );
    expect(user.username).toBe('newbob');
    expect(user).toBeInstanceOf(User);
    expect(user.isAdmin).toBe(false);

    // check types
    () => controller.getResponse(UserResource.current, controller.getState());
  });

  it('can override endpoint options', async () => {
    const UserResourceBase = resource({
      path: 'http\\://test.com/groups/:group/users/:id',
      schema: User,
      paginationField: 'cursor',
    });
    const UserResource = UserResourceBase.extend({
      getList: {
        path: ':blob',
        searchParams: {} as { isAdmin?: boolean },
        getOptimisticResponse(snap, params) {
          params.isAdmin;
          params.blob;
          // @ts-expect-error
          params.nothere;
          return [] as User[];
        },
        /*process(users: User[]) {
            return users.slice(0, 7);
          }, TODO: why doesn't this work?*/
      },
      partialUpdate: {
        getOptimisticResponse(snap, params, body) {
          params.id;
          params.group;
          // @ts-expect-error
          params.nothere;
          return {
            id: params.id,
            ...body,
          };
        },
      },
      delete: {
        getOptimisticResponse(snap, params) {
          return params;
        },
      },
    })
      .extend('justget', {})
      .extend('current', {
        path: '/current',
        searchParams: {} as { isAdmin?: boolean },
      })
      .extend('toggleAdmin', {
        path: '/toggle/:id',
        method: 'POST',
        body: undefined,
        getOptimisticResponse(snap, params) {
          params.id;
          // @ts-expect-error
          params.group;
          return {
            id: params.id,
          };
        },
      });

    () => UserResource.getList({ blob: '5', isAdmin: true });
    () =>
      UserResource.getList.getPage({
        blob: '5',
        isAdmin: true,
        cursor: 'next',
      });
    () => UserResource.getList.getPage({ blob: '5', cursor: 'next' });
    // @ts-expect-error
    () => UserResource.getList.getPage({ blob: '5', isAdmin: true });
    // @ts-expect-error
    () => UserResource.getList.getPage({ cursor: 'next', isAdmin: true });
    () => UserResource.get({ group: '1', id: '5' });
    () => UserResource.getList.push({ blob: '5' }, { username: 'bob' });
    () =>
      UserResource.getList.push(
        { blob: '5', isAdmin: true },
        { username: 'bob' },
      );
    () =>
      UserResource.getList.push(
        { blob: '5', isAdmin: false },
        { username: 'bob' },
      );
    // @ts-expect-error
    () => UserResource.getList.push({ group: 'bob' }, { username: 'bob' });
    () => UserResource.get({ id: 'hi', group: 'group' });
    () => UserResource.justget({ group: 'blob', id: '5' });
    // @ts-expect-error
    () => UserResource.justget({ id: '5' });
    () => UserResource.current();
    () => UserResource.current({ isAdmin: true });
    () => UserResource.toggleAdmin({ id: '5' });
    () => {
      // @ts-expect-error - POST should make this have sideEffect true
      const DONOTUSE: false = UserResource.toggleAdmin.sideEffect;
    };
    // @ts-expect-error
    () => UserResource.justget({ id: '5' });

    mynock.get(`/current`).reply(200, {
      id: 5,
      username: 'bob',
      email: 'bob@bob.com',
      isAdmin: false,
    });

    mynock.get(`/5?isAdmin=false`).reply(200, [
      {
        id: 5,
        username: 'bob',
        email: 'bob@bob.com',
        isAdmin: false,
      },
    ]);

    const { result, waitForNextUpdate, controller } = renderDataClient(() => {
      return [
        useSuspense(UserResource.current),
        useSuspense(UserResource.getList, { blob: '5', isAdmin: false }),
      ] as const;
    });
    await waitForNextUpdate();
    expect(result.current[1].length).toBe(1);

    expect(result.current[0].email).toBe('bob@bob.com');
    // @ts-expect-error
    expect(result.current[0].notexist).toBeUndefined();

    mynock.post(`/5?isAdmin=false`).reply(201, (uri, body) => ({
      id: 10,
      username: 'bob',
      email: 'newbob@bob.com',
      ...(body as any),
    }));

    await act(async () => {
      const user = await controller.fetch(
        UserResource.getList.push,
        { blob: '5', isAdmin: false },
        { username: 'newbob' },
      );
      expect(user.username).toBe('newbob');
      expect(user).toBeInstanceOf(User);
      expect(user.isAdmin).toBe(false);
    });
    expect(result.current[1].length).toBe(2);
    expect(result.current[1][1].username).toBe('newbob');
  });

  it('can override with no generics', async () => {
    const UserResource = resource({
      path: 'http\\://test.com/groups/:group/users/:id',
      schema: User,
      paginationField: 'cursor',
    }).extend({
      getList: {
        dataExpiryLength: 10 * 60 * 1000,
      },
    });

    const a: undefined = UserResource.getList.sideEffect;
    // @ts-expect-error
    const b: true = UserResource.getList.sideEffect;
    () => useSuspense(UserResource.getList, { group: 'hi' });
  });

  it('can override resource endpoints (function form)', async () => {
    const UserResource = resource({
      path: 'http\\://test.com/groups/:group/users/:id',
      schema: User,
      paginationField: 'cursor',
    }).extend(resourceBase => ({
      getList: resourceBase.getList.extend({
        path: ':blob',
        searchParams: {} as { isAdmin?: boolean },
        getOptimisticResponse(snap, params) {
          params.isAdmin;
          params.blob;
          // @ts-expect-error
          params.nothere;
          return [] as User[];
        },
        process(users: User[]) {
          if (!Array.isArray(users)) return users;
          return users.slice(0, 7);
        },
      }),
      partialUpdate: resourceBase.partialUpdate.extend({
        getOptimisticResponse(snap, params, body) {
          params.id;
          params.group;
          // @ts-expect-error
          params.nothere;
          return {
            id: params.id,
            ...body,
          };
        },
      }),
      delete: resourceBase.delete.extend({
        getOptimisticResponse(snap, params) {
          return params;
        },
      }),
      justget: resourceBase.get,
      current: resourceBase.get.extend({
        path: '/current',
        searchParams: {} as { isAdmin?: boolean },
      }),
      toggleAdmin: resourceBase.get.extend({
        path: '/toggle/:id',
        method: 'POST',
        body: undefined,
        getOptimisticResponse(snap, params) {
          params.id;
          // @ts-expect-error
          params.group;
          return {
            id: params.id,
          };
        },
      }),
    }));

    () => UserResource.getList({ blob: '5', isAdmin: true });
    () =>
      UserResource.getList.getPage({
        blob: '5',
        isAdmin: true,
        cursor: 'next',
      });
    () => UserResource.getList.getPage({ blob: '5', cursor: 'next' });
    // @ts-expect-error
    () => UserResource.getList.getPage({ blob: '5', isAdmin: true });
    // @ts-expect-error
    () => UserResource.getList.getPage({ cursor: 'next', isAdmin: true });
    () => UserResource.get({ group: '1', id: '5' });
    () => UserResource.getList.unshift({ blob: '5' }, { username: 'bob' });
    () =>
      UserResource.getList.push(
        { blob: '5', isAdmin: true },
        { username: 'bob' },
      );
    () =>
      UserResource.getList.push(
        { blob: '5', isAdmin: false },
        { username: 'bob' },
      );
    // @ts-expect-error
    () => UserResource.getList.push({ group: 'bob' }, { username: 'bob' });
    () => UserResource.get({ id: 'hi', group: 'group' });
    () => UserResource.justget({ group: 'blob', id: '5' });
    // @ts-expect-error
    () => UserResource.justget({ id: '5' });
    () => UserResource.current();
    () => UserResource.current({ isAdmin: true });
    () => UserResource.toggleAdmin({ id: '5' });
    () => {
      // @ts-expect-error - POST should make this have sideEffect true
      const DONOTUSE: false = UserResource.toggleAdmin.sideEffect;
    };
    // @ts-expect-error
    () => UserResource.justget({ id: '5' });

    mynock.get(`/current`).reply(200, {
      id: 5,
      username: 'bob',
      email: 'bob@bob.com',
      isAdmin: false,
    });

    mynock.get(`/5?isAdmin=false`).reply(200, [
      {
        id: 5,
        username: 'bob',
        email: 'bob@bob.com',
        isAdmin: false,
      },
    ]);

    const { result, waitForNextUpdate, controller } = renderDataClient(() => {
      return [
        useSuspense(UserResource.current),
        useSuspense(UserResource.getList, { blob: '5', isAdmin: false }),
      ] as const;
    });
    await waitForNextUpdate();
    expect(result.current[1].length).toBe(1);

    expect(result.current[0].email).toBe('bob@bob.com');
    // @ts-expect-error
    expect(result.current[0].notexist).toBeUndefined();

    mynock.post(`/5?isAdmin=false`).reply(201, (uri, body) => ({
      id: 10,
      username: 'bob',
      email: 'newbob@bob.com',
      ...(body as any),
    }));

    await act(async () => {
      const user = await controller.fetch(
        UserResource.getList.push,
        { blob: '5', isAdmin: false },
        { username: 'newbob' },
      );
      expect(user.username).toBe('newbob');
      expect(user).toBeInstanceOf(User);
      expect(user.isAdmin).toBe(false);
    });
    expect(result.current[1].length).toBe(2);
    expect(result.current[1][1].username).toBe('newbob');
  });

  it('should not allow paths without at least one argument', () => {
    class Todo extends Entity {
      id = '';
      userId = 0;
      title = '';
      completed = false;

      static key = 'Todo';
      pk() {
        return this.id;
      }
    }

    expect(() =>
      resource({
        // TODO(see path types): @ts-expect-error
        path: '/todos/',
        schema: Todo,
      }),
    ).toThrowErrorMatchingSnapshot();
  });

  class UnwrapEndpoint<O extends RestGenerics = any> extends RestEndpoint<O> {
    process(value: any, ..._args: any) {
      return value.data;
    }
  }
  const path = 'http\\://test.com/groups/:group/users/:id';
  it.each([
    [
      'base class process()',
      resource({ path, schema: User, Endpoint: UnwrapEndpoint }),
    ],
    [
      'resource process option',
      resource({ path, schema: User, process: (value: any) => value.data }),
    ],
  ])('delete runs the %s', async (_, EnvelopeResource) => {
    mynock
      .delete(`/groups/five/users/5`)
      .reply(200, { data: { id: 5 }, meta: {} })
      .delete(`/groups/five/users/6`)
      .reply(204)
      .delete(`/groups/five/users/7`)
      .reply(200, { data: null })
      .delete(`/groups/five/users/8`)
      .reply(200, { data: [{ id: 5 }] });
    await expect(
      EnvelopeResource.delete({ group: 'five', id: '5' }),
    ).resolves.toEqual({ id: 5 });
    // an empty body, or one process() empties, becomes the params
    await expect(
      EnvelopeResource.delete({ group: 'five', id: '6' }),
    ).resolves.toEqual({ group: 'five', id: '6' });
    await expect(
      EnvelopeResource.delete({ group: 'five', id: '7' }),
    ).resolves.toEqual({ group: 'five', id: '7' });
    // so does an array, which has no members of the deleted entity
    await expect(
      EnvelopeResource.delete({ group: 'five', id: '8' }),
    ).resolves.toEqual({ group: 'five', id: '8' });
  });

  /** What is left in the list after deleting with `params` */
  async function listAfterDelete(
    { getList, delete: del }: { getList: any; delete: any },
    list: object[],
    params: Record<string, string | number>,
    ...listArgs: object[]
  ): Promise<any[]> {
    const { result, controller } = renderDataClient(
      () => useSuspense(getList, ...listArgs) as any[],
      {
        initialFixtures: [
          { endpoint: getList, args: listArgs, response: list },
        ],
      },
    );
    expect(result.current).toHaveLength(list.length);
    await act(async () => {
      await controller.fetch(del, params);
    });
    return result.current;
  }

  describe.each(['development', 'production'])('delete in %s', env => {
    const originalEnv = process.env.NODE_ENV;
    beforeEach(() => {
      process.env.NODE_ENV = env;
    });
    afterEach(() => {
      process.env.NODE_ENV = originalEnv;
    });

    class Member extends Entity {
      group = '';
      id = '';

      pk() {
        return `${this.group},${this.id}`;
      }
    }

    it.each([
      ['no pk', { message: 'User deleted' }],
      ['part of the pk', { id: '5', message: 'User deleted' }],
      ['the full pk', { group: 'five', id: '5' }],
      ['a string', 'User deleted'],
      ['the remaining list', [{ group: 'five', id: '6' }]],
    ])(
      'removes the entity from lists when the body has %s',
      async (_, body) => {
        const MemberResource = resource({ path, schema: Member });
        mynock.delete(`/groups/five/users/5`).reply(200, JSON.stringify(body));
        const list = [
          { group: 'five', id: '5' },
          { group: 'five', id: '6' },
        ];
        expect(
          await listAfterDelete(MemberResource, list, list[0], {
            group: 'five',
          }),
        ).toMatchObject([{ id: '6' }]);
      },
    );
  });

  it.each([
    [[new schema.Invalidate(User)], [{ id: 5 }, { id: 6 }]],
    [{ user: new schema.Invalidate(User) }, { user: { id: 5 } }],
  ])(
    'delete with a schema other than Invalidate keeps the body as is',
    async (deleteSchema, body) => {
      mynock.delete(`/groups/five/users/5`).times(2).reply(200, body);
      const params = { group: 'five', id: '5' };
      await expect(
        UserResource.delete.extend({ schema: deleteSchema })(params),
      ).resolves.toEqual(body);
      await expect(
        resource({ path, schema: deleteSchema }).delete(params),
      ).resolves.toEqual(body);
    },
  );

  describe('delete identifies the item', () => {
    class Item extends Entity {
      id = '';
      type = '';
    }
    const message = { message: 'Deleted' };
    const items = [{ id: '5' }, { id: '6' }];
    let errorSpy: jest.SpyInstance;
    beforeEach(() => {
      errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
      errorSpy.mockRestore();
    });

    it.each([
      ['a null pk', { id: null, message: 'Deleted' }, { id: '5' }],
      ['a string', 'Deleted', { id: '5' }],
      ['a message', message, { id: '5', ...message }],
      ['another pk', { id: '6' }, { id: '6' }],
    ])('when the body has %s', async (_, body, resolved) => {
      const ItemResource = resource({
        path: 'http\\://test.com/items/:id',
        schema: Item,
      });
      mynock.delete(`/items/5`).times(2).reply(200, JSON.stringify(body));
      await expect(ItemResource.delete({ id: '5' })).resolves.toMatchObject(
        resolved,
      );
      expect(
        await listAfterDelete(ItemResource, items, { id: '5' }),
      ).toMatchObject([{ id: resolved.id === '5' ? '6' : '5' }]);
    });

    it('resolves to the params when the body is empty', async () => {
      class ItemByArgs extends Entity {
        id?: string = undefined;

        pk(_parent?: any, _key?: string, args?: readonly any[]) {
          return this.id ?? args?.[0]?.id;
        }
      }
      mynock.delete(`/items/5`).times(2).reply(204);
      await expect(
        resource({
          path: 'http\\://test.com/items/:id',
          schema: ItemByArgs,
        }).delete({ id: '5' }),
      ).resolves.toEqual({ id: '5' });
      await expect(
        resource({
          path: 'http\\://test.com/items/:itemId',
          schema: Item,
        }).delete({ itemId: '5' }),
      ).resolves.toEqual({ itemId: '5' });
    });

    it('not by a string, which may be a message', async () => {
      const ItemResource = resource({
        path: 'http\\://test.com/items/:itemId',
        schema: Item,
      });
      const list = [{ id: '5' }, { id: 'OK' }];
      mynock.delete(`/items/5`).reply(200, '"OK"');
      expect(
        await listAfterDelete(ItemResource, list, { itemId: '5' }),
      ).toMatchObject(list);
    });

    it('when an optional param after it is left out', async () => {
      const ItemResource = resource({
        path: 'http\\://test.com/items/:id{/:revision}',
        schema: Item,
      });
      mynock.delete(`/items/5`).reply(200, message);
      expect(
        await listAfterDelete(
          {
            getList: ItemResource.getList.extend({
              path: 'http\\://test.com/items',
            }),
            delete: ItemResource.delete,
          },
          items,
          { id: '5' },
        ),
      ).toMatchObject([{ id: '6' }]);
    });

    it('when delete is extended with an equivalent schema', async () => {
      const ItemResource = resource({
        path: 'http\\://test.com/items/:id',
        schema: Item,
      }).extend({ delete: { schema: new schema.Invalidate(Item) } });
      mynock.delete(`/items/5`).reply(200, message);
      expect(
        await listAfterDelete(ItemResource, items, { id: '5' }),
      ).toMatchObject([{ id: '6' }]);
    });

    it.each([
      ['path', '/groups/:group/users/:id', '/groups/five/users/5'],
      ['query', '/users/:id', '/users/5?group=five'],
    ])(
      "when process() can't handle a %s param",
      async (_, strictPath, requested) => {
        class Strict extends Item {
          static process(value: any): any {
            if ('group' in value) throw new Error('unknown member: group');
            // undefined is how process() says the entity was deleted
            return value.deleted ? undefined : { ...value };
          }
        }
        const StrictResource = resource({
          path: `http\\://test.com${strictPath}`,
          searchParams: {} as { group?: string },
          schema: Strict,
        });
        mynock.delete(requested).reply(200, { id: '5', deleted: true });
        expect(
          await listAfterDelete(
            {
              getList: StrictResource.getList,
              delete: StrictResource.delete.extend({
                searchParams: {} as { group?: string },
              }),
            },
            items,
            { group: 'five', id: '5' },
            { group: 'five' },
          ),
        ).toMatchObject([{ id: '6' }]);
      },
    );

    it('when process() changes the response in place', async () => {
      class Mongo extends Item {
        static process(value: any): any {
          value.id = value._id;
          delete value._id;
          return value;
        }
      }
      const MongoResource = resource({
        path: 'http\\://test.com/items/:id',
        schema: Mongo,
      });
      mynock.delete(`/items/5`).reply(200, { _id: '5' });
      expect(
        await listAfterDelete(MongoResource, [{ _id: '5' }, { _id: '6' }], {
          id: '5',
        }),
      ).toMatchObject([{ id: '6' }]);
    });

    describe("not by a parent's id in the url", () => {
      class Comment extends Entity {
        id?: string = undefined;
        commentId?: string = undefined;

        pk() {
          return this.id ?? this.commentId;
        }
      }
      const CommentResource = resource({
        path: 'http\\://test.com/posts/:id/comments/:commentId',
        schema: Comment,
      });
      const params = { id: '6', commentId: '5' };

      it.each([
        ['nothing of it', message, ['5', '6']],
        ['the pk', { commentId: '5' }, ['6']],
      ])(
        'when pk() reads its parent, and the body has %s',
        async (_, body, left) => {
          class ParentComment extends Entity {
            commentId = '';

            pk(parent?: any) {
              return parent?.id ?? this.commentId;
            }
          }
          const ParentResource = resource({
            path: CommentResource.delete.path,
            schema: ParentComment,
          });
          mynock.delete(`/posts/6/comments/5`).reply(200, body);
          expect(
            await listAfterDelete(
              ParentResource,
              [{ commentId: '5' }, { commentId: '6' }],
              params,
              { id: '6' },
            ),
          ).toMatchObject(left.map(commentId => ({ commentId })));
        },
      );

      it('when the body has the pk', async () => {
        mynock.delete(`/posts/6/comments/5`).reply(200, { commentId: '5' });
        expect(
          await listAfterDelete(CommentResource, items, params, { id: '6' }),
        ).toMatchObject([{ id: '6' }]);
      });

      it.each([
        ['converts to a number', 5, (id: any) => `${BigInt(id)}`],
        ['converts to a number', -5, (id: any) => `${BigInt(id)}`],
        [
          'needs as a number',
          5,
          (id: any) => {
            if (!Number.isInteger(id)) throw new Error('not a number');
            return id;
          },
        ],
      ])(
        'when the body has the pk, which process() %s (%s)',
        async (_, commentId, convert) => {
          class StrictComment extends Comment {
            static process(value: any): any {
              return { ...value, commentId: convert(value.commentId) };
            }
          }
          const StrictResource = resource({
            path: CommentResource.delete.path,
            schema: StrictComment,
          });
          const list = [
            { id: `${commentId}`, commentId },
            { id: '6', commentId: 6 },
          ];
          for (const param of [commentId, `${commentId}`]) {
            mynock
              .delete(`/posts/6/comments/${commentId}`)
              .reply(200, { commentId });
            expect(
              await listAfterDelete(
                StrictResource,
                list,
                { id: '6', commentId: param },
                { id: '6' },
              ),
            ).toMatchObject([{ id: '6' }]);
          }
        },
      );

      it.each([
        ['only a message', 200, message, CommentResource],
        ['nothing', 204, undefined, CommentResource],
        [
          'only a message, with the path from extend()',
          200,
          message,
          resource({
            path: 'http\\://test.com/comments/:id',
            schema: Comment,
          }).extend({ delete: { path: CommentResource.delete.path } }),
        ],
      ])('when the body has %s', async (_, status, body, { delete: del }) => {
        mynock.delete(`/posts/6/comments/5`).reply(status, body);
        expect(
          await listAfterDelete(
            { getList: CommentResource.getList, delete: del },
            items,
            params,
            { id: '6' },
          ),
        ).toMatchObject(items);
        // nothing says which comment it was, so development reports it
        expect(errorSpy).toHaveBeenCalledWith(
          expect.objectContaining({
            message: expect.stringContaining('Missing usable primary key'),
          }),
        );
      });
    });

    it.each([
      ["not by a parent's id in the url", message, ['8', '5']],
      ['by its own id in the body', { id: '5' }, ['8']],
    ])('%s, when the pk also has a query param', async (_, body, left) => {
      class TenantComment extends Item {
        tenant = '';

        pk() {
          return `${this.tenant},${this.id}`;
        }
      }
      const TenantResource = resource({
        path: 'http\\://test.com/posts/:id/comments/:commentId',
        searchParams: {} as { tenant: string },
        schema: TenantComment,
      });
      const list = [
        { id: '8', tenant: 'acme' },
        { id: '5', tenant: 'acme' },
      ];
      mynock
        .delete(`/posts/8/comments/5`)
        .query({ tenant: 'acme' })
        .reply(200, body);
      const del = TenantResource.delete.extend({
        searchParams: {} as { tenant: string },
      });
      expect(
        await listAfterDelete(
          { getList: TenantResource.getList, delete: del },
          list,
          { id: '8', commentId: '5', tenant: 'acme' },
          { id: '8', tenant: 'acme' },
        ),
      ).toMatchObject(left.map(id => ({ id, tenant: 'acme' })));
    });

    it.each([
      ['5-title', /^\d+/],
      ['title-5', /\d+$/],
      ['post-5-title', /\d+/],
      ['título-5-ñ', /\d+/],
    ])(
      'when the pk has a parent and part of the param (%s)',
      async (id, re) => {
        class Post extends Entity {
          group = '';
          id = '';

          pk() {
            return `${this.group},${this.id.match(re)?.[0]}`;
          }
        }
        const PostResource = resource({
          path: 'http\\://test.com/groups/:group/posts/:id',
          schema: Post,
        });
        mynock
          .delete(`/groups/five/posts/${encodeURIComponent(id)}`)
          .reply(204);
        const group = 'five';
        expect(
          await listAfterDelete(
            PostResource,
            [
              { group, id: '5' },
              { group, id: '6' },
            ],
            { group, id },
            { group },
          ),
        ).toMatchObject([{ id: '6' }]);
      },
    );

    it('when the pk has a parent and an id that is only punctuation', async () => {
      class Tag extends Entity {
        group = '';
        id = '';

        pk() {
          return `${this.group},${this.id}`;
        }
      }
      const TagResource = resource({
        path: 'http\\://test.com/groups/:group/tags/:id',
        schema: Tag,
      });
      mynock.delete(`/groups/five/tags/_`).reply(204);
      const group = 'five';
      expect(
        await listAfterDelete(
          TagResource,
          [
            { group, id: '_' },
            { group, id: '6' },
          ],
          { group, id: '_' },
          { group },
        ),
      ).toMatchObject([{ id: '6' }]);
    });

    it.each([
      ['uppercase ids', 'ABC-5', /^[A-Z]+-\d+$/, 204, undefined],
      ['ids above 0', '1', /^[1-9]\d*$/, 200, '"Deleted"'],
      ['its own id, and the body is a string', '1', /^1$/, 200, '"Deleted"'],
    ])(
      "not by a parent's id, when process() only takes %s",
      async (_, commentId, format, status, body) => {
        class Comment extends Item {
          static process(value: any): any {
            if (value.commentId && !format.test(value.commentId))
              throw new Error('unknown id');
            return { ...value };
          }
        }
        const CommentResource = resource({
          path: 'http\\://test.com/posts/:id/comments/:commentId',
          schema: Comment,
        });
        mynock.delete(`/posts/6/comments/${commentId}`).reply(status, body);
        expect(
          await listAfterDelete(
            CommentResource,
            items,
            { id: '6', commentId },
            { id: '6' },
          ),
        ).toMatchObject(items);
      },
    );

    it.each([
      [1735689600000, 1735776000000, 86400000],
      ['1735689600000', 1735776000000, 86400000],
      [0, 100, 100],
      [20, 100, 100],
    ])(
      'when the pk has a parent and a rounded param (%p)',
      async (offset, other, size) => {
        class Page extends Entity {
          book = '';
          offset = 0;

          pk() {
            if (this.offset == null) return undefined;
            return `${this.book},${Math.floor(Number(this.offset) / size)}`;
          }
        }
        const PageResource = resource({
          path: 'http\\://test.com/books/:book/pages/:offset',
          schema: Page,
        });
        mynock.delete(`/books/a/pages/${offset}`).reply(204);
        const book = 'a';
        expect(
          await listAfterDelete(
            PageResource,
            [
              { book, offset: +offset },
              { book, offset: other },
            ],
            { book, offset },
            { book },
          ),
        ).toMatchObject([{ offset: other }]);
      },
    );

    it("when the body is empty and process() only takes the item's own id", async () => {
      class Member extends Entity {
        group = '';
        id = '';

        pk() {
          return `${this.group},${this.id}`;
        }

        static process(value: any): any {
          if (!['5', '6'].includes(value.id)) throw new Error('unknown id');
          return { ...value };
        }
      }
      const MemberResource = resource({
        path: 'http\\://test.com/groups/:group/members/:id',
        schema: Member,
      });
      mynock.delete(`/groups/five/members/5`).reply(204);
      const group = 'five';
      expect(
        await listAfterDelete(
          MemberResource,
          items.map(item => ({ group, ...item })),
          { group, id: '5' },
          { group },
        ),
      ).toMatchObject([{ id: '6' }]);
    });

    it('when only the query has the pk', async () => {
      const ItemResource = resource({
        path: 'http\\://test.com/orgs/:org/items/:id',
        schema: Item,
      });
      mynock.delete(`/orgs/1/items`).query({ id: '5' }).reply(200, message);
      expect(
        await listAfterDelete(
          {
            getList: ItemResource.getList,
            delete: ItemResource.delete.extend({
              path: 'http\\://test.com/orgs/:org/items',
              searchParams: {} as { id: string },
            }),
          },
          items,
          { org: '1', id: '5' },
          { org: '1' },
        ),
      ).toMatchObject([{ id: '6' }]);
    });

    it("not by a parent's id in the url, when optimistic", async () => {
      const PhotoResource = resource({
        path: 'http\\://test.com/albums/:id/photos/:name',
        schema: Item,
        optimistic: true,
      });
      mynock.delete(`/albums/6/photos/beach`).delay(50).reply(200, { id: '5' });
      const { result, controller } = renderDataClient(
        () => useSuspense(PhotoResource.getList, { id: '6' }),
        {
          initialFixtures: [
            {
              endpoint: PhotoResource.getList,
              args: [{ id: '6' }],
              response: items,
            },
          ],
        },
      );
      let response: any;
      act(() => {
        response = controller.fetch(PhotoResource.delete, {
          id: '6',
          name: 'beach',
        });
      });
      expect(result.current).toMatchObject(items);
      await act(() => response);
      expect(result.current).toMatchObject([{ id: '6' }]);
    });

    describe('of a Union', () => {
      class Post extends Item {}
      class Link extends Item {}
      const union = new Union({ post: Post, link: Link }, 'type');
      const FeedResource = resource({
        path: 'http\\://test.com/feed/:id',
        schema: union,
      });
      const feed = [
        { id: '5', type: 'post' },
        { id: '6', type: 'link' },
      ];

      it.each([
        ['only a message', 200, message],
        ['nothing', 204, undefined],
        ['a string', 200, '"Deleted"'],
      ])('when the body has %s', async (_, status, body) => {
        mynock.delete(`/feed/6`).reply(status, body);
        expect(
          await listAfterDelete(FeedResource, feed, { id: '6' }),
        ).toMatchObject([{ id: '5' }]);
      });

      it.each([
        ['only a message', 200, message],
        ['nothing', 204, undefined],
      ])(
        'when the body has %s and pk() falls back to the args',
        async (_, status, body) => {
          const byArgs = (Base: typeof Item) =>
            class extends Base {
              pk(_parent?: any, _key?: string, args?: readonly any[]) {
                return this.id ?? args?.[0]?.id;
              }
            };
          class PostByArgs extends byArgs(Post) {}
          class LinkByArgs extends byArgs(Link) {}
          const ArgsResource = resource({
            path: FeedResource.delete.path,
            schema: new Union({ post: PostByArgs, link: LinkByArgs }, 'type'),
          });
          mynock.delete(`/feed/6`).reply(status, body);
          expect(
            await listAfterDelete(ArgsResource, feed, { id: '6' }),
          ).toMatchObject([{ id: '5' }]);
        },
      );

      describe("not by a parent's id that only some types take from the url", () => {
        class PostByArgs extends Post {
          pk(_parent?: any, _key?: string, args?: readonly any[]) {
            return this.id ?? args?.[0]?.id;
          }
        }
        class Reply extends Entity {
          entryId = '';
          type = '';

          pk() {
            return this.entryId;
          }
        }
        const list = [
          { id: '8', type: 'post' },
          { id: '5', type: 'post' },
          { entryId: '6', type: 'reply' },
        ];

        it.each([
          ['only a message', 'the response', 200, message, Post],
          ['only a message', 'the args too', 200, message, PostByArgs],
          ['nothing', 'the args too', 204, undefined, PostByArgs],
        ])(
          'when the body has %s and pk() reads %s',
          async (_, __, status, body, post) => {
            const EntryResource = resource({
              path: 'http\\://test.com/posts/:id/entries/:entryId',
              schema: new Union({ post, reply: Reply }, 'type'),
            });
            mynock.delete(`/posts/8/entries/5`).reply(status, body);
            expect(
              await listAfterDelete(
                EntryResource,
                list,
                { id: '8', entryId: '5' },
                { id: '8' },
              ),
            ).toMatchObject(list);
          },
        );
      });

      it.each([true, false])(
        "not by a parent's id when process() rejects another item id (optimistic: %p)",
        async optimistic => {
          const uuid = (end: number) =>
            `123e4567-e89b-42d3-a456-42661417400${end}`;
          class StrictPost extends Post {
            static process(value: any): any {
              if ('entryId' in value && !/^.{14}4.{21}$/.test(value.entryId))
                throw new Error('not a v4 UUID');
              return { ...value };
            }
          }
          class Reply extends Entity {
            entryId = '';
            type = '';

            pk() {
              return this.entryId;
            }
          }
          const EntryResource = resource({
            path: 'http\\://test.com/posts/:id/entries/:entryId',
            schema: new Union({ post: StrictPost, reply: Reply }, 'type'),
            optimistic,
          });
          const list = [
            { id: uuid(1), type: 'post' },
            { id: uuid(2), type: 'post' },
            { entryId: uuid(3), type: 'reply' },
          ];
          const params = { id: uuid(1), entryId: uuid(2) };
          mynock.delete(`/posts/${uuid(1)}/entries/${uuid(2)}`).reply(204);
          expect(
            await listAfterDelete(EntryResource, list, params, {
              id: uuid(1),
            }),
          ).toMatchObject(list);
          if (optimistic)
            expect(
              (EntryResource.delete as any).getOptimisticResponse({}, params),
            ).toEqual({});
        },
      );

      it('by the url when another type needs more than the url has', async () => {
        class Reading extends Item {
          sensor = '';

          pk() {
            return this.sensor && `${this.sensor},${this.id}`;
          }
        }
        const SensorFeedResource = resource({
          path: 'http\\://test.com/feed/:id',
          schema: new Union({ post: Post, reading: Reading }, 'type'),
        });
        const list = [
          { id: '5', type: 'post' },
          { id: '5', sensor: 'a', type: 'reading' },
        ];
        mynock.delete(`/feed/5`).reply(200, message);
        expect(
          await listAfterDelete(SensorFeedResource, list, { id: '5' }),
        ).toMatchObject([list[1]]);
      });

      it.each([
        ['nothing', 204, undefined],
        ['the pk without the type', 200, { id: '5' }],
      ])(
        'by the type in the url when the body has %s',
        async (_, status, body) => {
          const TypedResource = resource({
            path: 'http\\://test.com/feed/:type/:id',
            schema: new Union({ post: Post, link: Link }, (value: any) =>
              value.type.toLowerCase(),
            ),
          });
          mynock.delete(`/feed/LINK/5`).reply(status, body);
          expect(
            await listAfterDelete(
              {
                getList: FeedResource.getList,
                delete: TypedResource.delete,
              },
              [feed[0], { id: '5', type: 'link' }],
              { type: 'LINK', id: '5' },
            ),
          ).toMatchObject([feed[0]]);
        },
      );
    });
  });

  // `userId` is in the params, and would make the item Personal
  describe('delete does not let params pick the entity type', () => {
    class Shared extends Entity {
      id = '';
    }
    class Personal extends Shared {
      userId = '';
    }
    const types = { shared: Shared, personal: Personal };
    const classify = (item: any) => (item.userId ? 'personal' : 'shared');
    const unionPath = 'http\\://test.com/users/:userId/items/:id' as const;
    const UnionResource = resource({
      path: unionPath,
      schema: new Union(types, classify),
    });

    it.each([
      ['a Union', UnionResource],
      [
        'a Union with process()',
        resource({
          path: unionPath,
          schema: Object.assign(new Union(types, classify), {
            process: (value: unknown) => value,
          }),
        }),
      ],
      [
        'an overridden polymorphic schema',
        resource({ path: unionPath, schema: Shared }).extend({
          delete: { schema: new schema.Invalidate(types, classify) },
        }),
      ],
    ])('of %s', async (_, { delete: del }) => {
      mynock.delete(`/users/8/items/5`).reply(200, { id: '5' });
      expect(
        await listAfterDelete(
          { getList: UnionResource.getList, delete: del },
          [{ id: '5' }, { id: '5', userId: '8' }],
          { userId: '8', id: '5' },
          { userId: '8' },
        ),
      ).toEqual([Personal.fromJS({ id: '5', userId: '8' })]);
    });

    it.each([
      ['nothing', 204, undefined],
      ['only a message', 200, { message: 'Deleted' }],
    ])(
      'unless pk() took the pk from the params, when the body has %s',
      async (_, status, body) => {
        class SharedByArgs extends Entity {
          id?: string = undefined;
          tenant?: string = undefined;

          pk(_parent?: any, _key?: string, args?: readonly any[]) {
            return `${this.tenant ?? args?.[0]?.tenant},${this.id ?? args?.[0]?.id}`;
          }
        }
        class PersonalByArgs extends SharedByArgs {
          userId = '';
        }
        const ArgsResource = resource({
          path: 'http\\://test.com/:tenant/users/:userId/items/:id',
          schema: new Union(
            { shared: SharedByArgs, personal: PersonalByArgs },
            classify,
          ),
        });
        const params = { tenant: 'acme', userId: '8', id: '5' };
        mynock.delete(`/acme/users/8/items/5`).reply(status, body);
        expect(
          await listAfterDelete(
            ArgsResource,
            [{ tenant: 'acme', id: '5' }, params],
            params,
            { tenant: 'acme', userId: '8' },
          ),
        ).toEqual([SharedByArgs.fromJS({ tenant: 'acme', id: '5' })]);
      },
    );

    it.each([
      [
        'needs the params',
        'id',
        (item: any, params: any) =>
          params?.tenant && item.id ? `${params.tenant},${item.id}` : undefined,
      ],
      [
        'falls back to the params',
        'id',
        (item: any, params: any) => item.id || params?.id,
      ],
      [
        'falls back to a param with another name',
        'itemId',
        (item: any, params: any) => item.id || params?.itemId,
      ],
      [
        'needs one param and falls back to another',
        'id',
        (item: any, params: any) => {
          const id = item.id || params?.id;
          return params?.tenant && id ? `${params.tenant},${id}` : undefined;
        },
      ],
    ])('when pk() %s', async (_, idParam, getPk) => {
      class SharedByArgs extends Shared {
        pk(_parent?: any, _key?: string, args?: readonly any[]) {
          return getPk(this, args?.[0]);
        }
      }
      class PersonalByArgs extends SharedByArgs {
        userId = '';
      }
      const ArgsResource = resource({
        path: `http\\://test.com/:tenant/users/:userId/items/:${idParam}`,
        schema: new Union(
          { shared: SharedByArgs, personal: PersonalByArgs },
          classify,
        ),
      });
      // the server may repeat some of the params
      for (const body of [{ id: '5' }, { id: '5', tenant: 'acme' }]) {
        mynock.delete(`/acme/users/8/items/5`).reply(200, body);
        expect(
          await listAfterDelete(
            ArgsResource,
            [{ id: '5' }, { id: '5', userId: '8' }],
            { tenant: 'acme', userId: '8', [idParam]: '5' },
            { tenant: 'acme', userId: '8' },
          ),
        ).toEqual([PersonalByArgs.fromJS({ id: '5', userId: '8' })]);
      }
    });

    it.each([
      ['no', { message: 'Deleted' }],
      ['a null', { id: null }],
    ])(
      'unless the body has %s pk, so it describes no entity',
      async (_, body) => {
        mynock.delete(`/users/8/items/5`).reply(200, JSON.stringify(body));
        expect(
          await listAfterDelete(
            UnionResource,
            [{ id: '5', userId: '8' }, { id: '6' }],
            { userId: '8', id: '5' },
            { userId: '8' },
          ),
        ).toEqual([Shared.fromJS({ id: '6' })]);
      },
    );
  });

  it('UserResource.get should work', async () => {
    const { result, waitForNextUpdate } = renderDataClient(() => {
      return useSuspense(UserResource.get, { group: 'five', id: '5' });
    });
    await waitForNextUpdate();
    expect(result.current).toEqual(User.fromJS(userPayload));
    result.current.isAdmin;
    //@ts-expect-error
    expect(result.current.notaMember).toBeUndefined();

    // @ts-expect-error
    () => useSuspense(UserResource.get, { id: '5' });
    // @ts-expect-error
    () => useSuspense(UserResource.get, { group: 'five' });
  });

  it('UserResource.getList should work', async () => {
    const { result, waitForNextUpdate } = renderDataClient(() => {
      return useSuspense(UserResource.getList, { group: 'five' });
    });
    await waitForNextUpdate();
    expect(result.current[0]).toEqual(User.fromJS(userPayload));
    result.current[0].isAdmin;
    //@ts-expect-error
    expect(result.current[0].notaMember).toBeUndefined();
    type A = Parameters<typeof UserResource.getList>;

    // @ts-expect-error
    () => useSuspense(UserResource.getList, { id: '5' });
    // @ts-expect-error
    () => useSuspense(UserResource.getList, {});
    // @ts-expect-error
    () => useSuspense(UserResource.getList);
  });

  it('UserResource.update should work', async () => {
    mynock
      .put(`/groups/five/users/${userPayload.id}`)
      .reply(200, (uri, body: any) => ({
        ...userPayload,
        ...body,
      }));

    const { result, waitForNextUpdate } = renderDataClient(
      () => {
        return [
          useSuspense(UserResource.get, { group: 'five', id: '5' }),
          useController(),
        ] as const;
      },
      {
        initialFixtures: [
          {
            endpoint: UserResource.get,
            args: [{ group: 'five', id: '5' }],
            response: userPayload,
          },
        ],
      },
    );
    // eslint-disable-next-line prefer-const
    let [user, controller] = result.current;
    expect(user.username).toBe(userPayload.username);
    await act(() => {
      controller.fetch(
        UserResource.update,
        { group: 'five', id: '5' },
        { username: 'never' },
      );
    });
    await waitForNextUpdate();
    [user] = result.current;
    expect(user.username).toBe('never');

    () =>
      controller.fetch(
        UserResource.update,
        { group: 'five', id: '5' },
        { username: 'never' },
        // @ts-expect-error
        { username: 'never' },
      );
    // @ts-expect-error
    () => controller.fetch(UserResource.update, { username: 'never' });
    // @ts-expect-error
    () => controller.fetch(UserResource.update, 1, 'hi');
    () =>
      controller.fetch(
        UserResource.update,
        { group: 'five', id: '5' },
        // @ts-expect-error
        { sdf: 'never' },
      );
    () =>
      controller.fetch(
        UserResource.update,
        // @ts-expect-error
        { sdf: 'five', id: '5' },
        { username: 'never' },
      );
  });

  it('UserResource.getList.push should work', async () => {
    mynock.post(`/groups/five/users`).reply(200, (uri, body: any) => ({
      id: 5,
      ...body,
    }));

    const { result } = renderDataClient(() => {
      return [
        useCache(UserResource.get, { group: 'five', id: '5' }),
        useController(),
      ] as const;
    });
    // eslint-disable-next-line prefer-const
    let [_, controller] = result.current;
    await act(async () => {
      await controller.fetch(
        UserResource.getList.push,
        { group: 'five' },
        {
          username: 'createduser',
          email: 'haha@gmail.com',
        },
      );
    });
    const user = result.current[0];
    expect(user).toBeDefined();
    expect(user?.username).toBe('createduser');
    // our custom endpoint ensures this
    expect(user?.email).toBe('always@always.com');

    () =>
      controller.fetch(
        UserResource.getList.push,
        // @ts-expect-error
        { id: 'five' },
        { username: 'never' },
      );
    // @ts-expect-error
    () => controller.fetch(UserResource.getList.push, { username: 'never' });
    // @ts-expect-error
    () => controller.fetch(UserResource.getList.push, 1, 'hi');
    () =>
      controller.fetch(
        UserResource.getList.push,
        { group: 'five' },
        // @ts-expect-error
        { sdf: 'never' },
      );
    () =>
      controller.fetch(
        UserResource.getList.push,
        // @ts-expect-error
        { sdf: 'five' },
        { username: 'never' },
      );
  });

  it('UserResource.getList.remove should work', async () => {
    mynock
      .patch(`/groups/five/users`)
      .reply(200, (uri, body: any) => ({ ...body }));

    const { result, controller } = renderDataClient(
      () => {
        return {
          user2: useQuery(User, { id: 2 }),
          groupFive: useCache(UserResource.getList, { group: 'five' }),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: UserResource.getList,
            args: [{ group: 'five' }],
            response: [
              {
                id: 1,
                username: 'user1',
                email: 'user1@example.com',
                group: 'five',
              },
              {
                id: 2,
                username: 'user2',
                email: 'user2@example.com',
                group: 'five',
              },
            ],
          },
        ],
      },
    );

    expect(result.current.groupFive).toEqual([
      User.fromJS({
        id: 1,
        username: 'user1',
        email: 'user1@example.com',
        group: 'five',
      }),
      User.fromJS({
        id: 2,
        username: 'user2',
        email: 'user2@example.com',
        group: 'five',
      }),
    ]);

    // Verify the remove endpoint can be called and completes successfully
    await act(async () => {
      const response = await controller.fetch(
        UserResource.getList.remove,
        { group: 'five' },
        {
          id: 2,
          username: 'user2',
          email: 'user2@example.com',
          group: 'newgroup',
        },
      );
      expect(response.id).toEqual(2);
    });

    // should remove the user from the list
    expect(result.current.groupFive).toEqual([
      User.fromJS({
        id: 1,
        username: 'user1',
        email: 'user1@example.com',
        group: 'five',
      }),
    ]);

    // should also update the removed entity with the body data
    expect(result.current.user2?.group).toEqual('newgroup');

    () =>
      controller.fetch(
        UserResource.getList.remove,
        // @ts-expect-error
        { id: 'five' },
        { id: 1 },
      );
    // @ts-expect-error
    () => controller.fetch(UserResource.getList.remove, { username: 'never' });
    // @ts-expect-error
    () => controller.fetch(UserResource.getList.remove, 1, 'hi');
    () =>
      controller.fetch(
        UserResource.getList.remove,
        { group: 'five' },
        // @ts-expect-error
        { sdf: 'never' },
      );
    () =>
      controller.fetch(
        UserResource.getList.remove,
        // @ts-expect-error
        { sdf: 'five' },
        { id: 1 },
      );
  });

  it('UserResource.getList.move should work', async () => {
    mynock.patch(`/groups/five/users/2`).reply(200, (uri, body: any) => ({
      id: 2,
      username: 'user2',
      email: 'user2@example.com',
      group: 'ten',
      ...body,
    }));

    const { result, controller } = renderDataClient(
      () => {
        return {
          user2: useQuery(User, { id: 2 }),
          groupFive: useCache(UserResource.getList, { group: 'five' }),
          groupTen: useCache(UserResource.getList, { group: 'ten' }),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: UserResource.getList,
            args: [{ group: 'five' }],
            response: [
              {
                id: 1,
                username: 'user1',
                email: 'user1@example.com',
                group: 'five',
              },
              {
                id: 2,
                username: 'user2',
                email: 'user2@example.com',
                group: 'five',
              },
            ],
          },
          {
            endpoint: UserResource.getList,
            args: [{ group: 'ten' }],
            response: [
              {
                id: 3,
                username: 'user3',
                email: 'user3@example.com',
                group: 'ten',
              },
            ],
          },
        ],
      },
    );

    expect(result.current.groupFive).toHaveLength(2);
    expect(result.current.groupTen).toHaveLength(1);

    // PATCH /groups/five/users/2 - moves user 2 from 'five' to 'ten'
    await act(async () => {
      const response = await controller.fetch(
        UserResource.getList.move,
        { group: 'five', id: '2' },
        {
          id: 2,
          group: 'ten',
        },
      );
      expect(response.id).toEqual(2);
    });

    // user should be removed from group 'five'
    expect(result.current.groupFive).toHaveLength(1);
    expect(result.current.groupFive?.[0]?.username).toBe('user1');

    // user should be added to group 'ten'
    expect(result.current.groupTen).toHaveLength(2);
    expect(result.current.groupTen?.map((u: any) => u.username)).toEqual(
      expect.arrayContaining(['user3', 'user2']),
    );

    // entity should be updated
    expect(result.current.user2?.group).toEqual('ten');

    // move uses full path params (group + id), no searchParams
    () =>
      controller.fetch(
        UserResource.getList.move,
        { group: 'five', id: 2 },
        { id: 1, group: 'ten' },
      );
    () =>
      controller.fetch(
        UserResource.getList.move,
        // @ts-expect-error - missing required group
        { id: 2 },
        { id: 1 },
      );
    // @ts-expect-error
    () => controller.fetch(UserResource.getList.move, { username: 'never' });
    // @ts-expect-error
    () => controller.fetch(UserResource.getList.move, 1, 'hi');
    () =>
      controller.fetch(
        UserResource.getList.move,
        { group: 'five', id: 2 },
        // @ts-expect-error
        { sdf: 'never' },
      );
    () =>
      controller.fetch(
        UserResource.getList.move,
        // @ts-expect-error
        { sdf: 'five', id: 2 },
        { id: 1 },
      );
  });

  it('getList.move should work when entity lacks path param field', async () => {
    // Entity has 'status' but NOT 'team' - team is only a URL path param
    // Collection keys include both team (from path) and status (from searchParams)
    class Task extends Entity {
      readonly id: number | undefined = undefined;
      readonly title: string = '';
      readonly status: string = 'backlog';

      pk() {
        return this.id?.toString();
      }
    }

    const TeamTaskResource = resource({
      path: 'http\\://test.com/teams/:team/tasks/:id',
      searchParams: {} as { status: string },
      schema: Task,
    });

    mynock.patch(`/teams/alpha/tasks/3`).reply(200, (uri, body: any) => ({
      id: 3,
      title: 'My Task',
      status: 'in-progress',
      ...body,
    }));

    const { result, controller } = renderDataClient(
      () => {
        return {
          task3: useQuery(Task, { id: 3 }),
          backlog: useCache(TeamTaskResource.getList, {
            team: 'alpha',
            status: 'backlog',
          }),
          inProgress: useCache(TeamTaskResource.getList, {
            team: 'alpha',
            status: 'in-progress',
          }),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: TeamTaskResource.getList,
            args: [{ team: 'alpha', status: 'backlog' }],
            response: [
              { id: 1, title: 'Task 1', status: 'backlog' },
              { id: 3, title: 'My Task', status: 'backlog' },
            ],
          },
          {
            endpoint: TeamTaskResource.getList,
            args: [{ team: 'alpha', status: 'in-progress' }],
            response: [{ id: 2, title: 'Task 2', status: 'in-progress' }],
          },
        ],
      },
    );

    expect(result.current.backlog).toHaveLength(2);
    expect(result.current.inProgress).toHaveLength(1);

    // PATCH /teams/alpha/tasks/3 - move task 3 from backlog to in-progress
    // 'team' is only in URL params (not on entity); 'status' is in body and on entity
    await act(async () => {
      const response = await controller.fetch(
        TeamTaskResource.getList.move,
        { team: 'alpha', id: '3' },
        { id: 3, status: 'in-progress' },
      );
      expect(response.id).toEqual(3);
    });

    // task should be removed from backlog
    expect(result.current.backlog).toHaveLength(1);
    expect(result.current.backlog?.[0]?.title).toBe('Task 1');

    // task should be added to in-progress
    expect(result.current.inProgress).toHaveLength(2);
    expect(result.current.inProgress?.map((t: any) => t.title)).toEqual(
      expect.arrayContaining(['Task 2', 'My Task']),
    );

    // entity should be updated
    expect(result.current.task3?.status).toEqual('in-progress');
  });

  it('getList.move should work with searchParams-based collections', async () => {
    class Task extends Entity {
      readonly id: number | undefined = undefined;
      readonly title: string = '';
      readonly status: string = 'backlog';

      pk() {
        return this.id?.toString();
      }
    }

    const TaskResource = resource({
      path: 'http\\://test.com/tasks/:id',
      searchParams: {} as { status: string },
      schema: Task,
    });

    mynock.patch(`/tasks/3`).reply(200, (uri, body: any) => ({
      id: 3,
      title: 'My Task',
      status: 'in-progress',
      ...body,
    }));

    const { result, controller } = renderDataClient(
      () => {
        return {
          task3: useQuery(Task, { id: 3 }),
          backlog: useCache(TaskResource.getList, { status: 'backlog' }),
          inProgress: useCache(TaskResource.getList, {
            status: 'in-progress',
          }),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: TaskResource.getList,
            args: [{ status: 'backlog' }],
            response: [
              { id: 1, title: 'Task 1', status: 'backlog' },
              { id: 3, title: 'My Task', status: 'backlog' },
            ],
          },
          {
            endpoint: TaskResource.getList,
            args: [{ status: 'in-progress' }],
            response: [{ id: 2, title: 'Task 2', status: 'in-progress' }],
          },
        ],
      },
    );

    expect(result.current.backlog).toHaveLength(2);
    expect(result.current.inProgress).toHaveLength(1);

    // PATCH /tasks/3 - moves task 3 from 'backlog' to 'in-progress'
    await act(async () => {
      const response = await controller.fetch(
        TaskResource.getList.move,
        { id: '3' },
        { id: 3, status: 'in-progress' },
      );
      expect(response.id).toEqual(3);
    });

    // task should be removed from backlog
    expect(result.current.backlog).toHaveLength(1);
    expect(result.current.backlog?.[0]?.title).toBe('Task 1');

    // task should be added to in-progress
    expect(result.current.inProgress).toHaveLength(2);
    expect(result.current.inProgress?.map((t: any) => t.title)).toEqual(
      expect.arrayContaining(['Task 2', 'My Task']),
    );

    // entity should be updated
    expect(result.current.task3?.status).toEqual('in-progress');
  });

  it('getList.push should send an array of items as JSON', async () => {
    const BulkUserResource = resource({
      path: 'http\\://test.com/groups/:group/users/:id',
      schema: User,
    });
    let contentType: unknown;
    mynock.post(`/groups/five/users`).reply(201, function (uri, body: any) {
      contentType = this.req.headers['content-type'];
      return body.map((user: any, i: number) => ({ id: 10 + i, ...user }));
    });

    const { result, waitForNextUpdate } = renderDataClient(() => {
      return [
        useSuspense(BulkUserResource.getList, { group: 'five' }),
        useController(),
      ] as const;
    });
    await waitForNextUpdate();
    const controller = result.current[1];

    await act(async () => {
      const created = await controller.fetch(
        BulkUserResource.getList.push,
        { group: 'five' },
        [{ username: 'a' }, { username: 'b' }],
      );
      expect(created.map(user => user.username)).toEqual(['a', 'b']);
    });
    expect(contentType).toBe('application/json');
    expect(result.current[0].map(user => user.username)).toEqual([
      'ntucker',
      'a',
      'b',
    ]);
    // create is getList.push, so it takes arrays too
    () =>
      controller.fetch(BulkUserResource.create, { group: 'five' }, [
        { username: 'c' },
      ]);
  });

  it('getList.move should work with FormData body', async () => {
    class Task extends Entity {
      readonly id: number | undefined = undefined;
      readonly title: string = '';
      readonly status: string = 'backlog';

      pk() {
        return this.id?.toString();
      }
    }

    const TaskResource = resource({
      path: 'http\\://test.com/tasks/:id',
      searchParams: {} as { status: string },
      schema: Task,
    });

    mynock.patch(`/tasks/3`).reply(200, (uri, body: any) => ({
      id: 3,
      title: 'My Task',
      status: 'in-progress',
      ...(body instanceof FormData ? Object.fromEntries(body.entries()) : body),
    }));

    const { result, controller } = renderDataClient(
      () => {
        return {
          task3: useQuery(Task, { id: 3 }),
          backlog: useCache(TaskResource.getList, { status: 'backlog' }),
          inProgress: useCache(TaskResource.getList, {
            status: 'in-progress',
          }),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: TaskResource.getList,
            args: [{ status: 'backlog' }],
            response: [
              { id: 1, title: 'Task 1', status: 'backlog' },
              { id: 3, title: 'My Task', status: 'backlog' },
            ],
          },
          {
            endpoint: TaskResource.getList,
            args: [{ status: 'in-progress' }],
            response: [{ id: 2, title: 'Task 2', status: 'in-progress' }],
          },
        ],
      },
    );

    expect(result.current.backlog).toHaveLength(2);
    expect(result.current.inProgress).toHaveLength(1);

    // Use FormData as the body (simulates multipart form submission)
    const formData = new FormData();
    formData.append('id', '3');
    formData.append('status', 'in-progress');

    await act(async () => {
      const response = await controller.fetch(
        TaskResource.getList.move,
        { id: '3' },
        formData,
      );
      expect(response.id).toEqual(3);
    });
    // create takes FormData too
    () =>
      controller.fetch(TaskResource.create, { status: 'backlog' }, formData);

    // task should be removed from backlog
    expect(result.current.backlog).toHaveLength(1);
    expect(result.current.backlog?.[0]?.title).toBe('Task 1');

    // task should be added to in-progress
    expect(result.current.inProgress).toHaveLength(2);
    expect(result.current.inProgress?.map((t: any) => t.title)).toEqual(
      expect.arrayContaining(['Task 2', 'My Task']),
    );

    // entity should be updated
    expect(result.current.task3?.status).toEqual('in-progress');
  });

  it('getList.move should work optimistically with path-based collections', async () => {
    const OptUserResource = resource({
      path: 'http\\://test.com/groups/:group/users/:id',
      schema: User,
      optimistic: true,
    });

    mynock.patch(`/groups/five/users/2`).reply(200, () => ({
      id: 2,
      username: 'user2',
      email: 'user2@example.com',
      group: 'ten',
    }));

    const { result, controller } = renderDataClient(
      () => {
        return {
          user2: useQuery(User, { id: 2 }),
          groupFive: useCache(OptUserResource.getList, { group: 'five' }),
          groupTen: useCache(OptUserResource.getList, { group: 'ten' }),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: OptUserResource.getList,
            args: [{ group: 'five' }],
            response: [
              {
                id: 1,
                username: 'user1',
                email: 'user1@example.com',
                group: 'five',
              },
              {
                id: 2,
                username: 'user2',
                email: 'user2@example.com',
                group: 'five',
              },
            ],
          },
          {
            endpoint: OptUserResource.getList,
            args: [{ group: 'ten' }],
            response: [
              {
                id: 3,
                username: 'user3',
                email: 'user3@example.com',
                group: 'ten',
              },
            ],
          },
        ],
      },
    );

    expect(OptUserResource.getList.move.getOptimisticResponse).toBeDefined();
    expect(result.current.groupFive).toHaveLength(2);
    expect(result.current.groupTen).toHaveLength(1);

    let promise: any;
    act(() => {
      promise = controller.fetch(
        OptUserResource.getList.move,
        { group: 'five', id: '2' },
        { id: 2, group: 'ten' },
      );
    });

    // optimistic: should update immediately before network responds
    expect(result.current.groupFive).toHaveLength(1);
    expect(result.current.groupFive?.[0]?.username).toBe('user1');
    expect(result.current.groupTen).toHaveLength(2);
    expect(result.current.groupTen?.map((u: any) => u.username)).toEqual(
      expect.arrayContaining(['user3', 'user2']),
    );
    expect(result.current.user2?.group).toEqual('ten');

    // after server response, should still be correct
    await act(() => promise);
    expect(result.current.groupFive).toHaveLength(1);
    expect(result.current.groupTen).toHaveLength(2);
    expect(result.current.user2?.group).toEqual('ten');
  });

  it('getList.move should work optimistically with searchParams-based collections', async () => {
    class Task extends Entity {
      readonly id: number | undefined = undefined;
      readonly title: string = '';
      readonly status: string = 'backlog';

      pk() {
        return this.id?.toString();
      }
    }

    const TaskResource = resource({
      path: 'http\\://test.com/tasks/:id',
      searchParams: {} as { status: string },
      schema: Task,
      optimistic: true,
    });

    mynock.patch(`/tasks/3`).reply(200, () => ({
      id: 3,
      title: 'My Task',
      status: 'in-progress',
    }));

    const { result, controller } = renderDataClient(
      () => {
        return {
          task3: useQuery(Task, { id: 3 }),
          backlog: useCache(TaskResource.getList, { status: 'backlog' }),
          inProgress: useCache(TaskResource.getList, {
            status: 'in-progress',
          }),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: TaskResource.getList,
            args: [{ status: 'backlog' }],
            response: [
              { id: 1, title: 'Task 1', status: 'backlog' },
              { id: 3, title: 'My Task', status: 'backlog' },
            ],
          },
          {
            endpoint: TaskResource.getList,
            args: [{ status: 'in-progress' }],
            response: [{ id: 2, title: 'Task 2', status: 'in-progress' }],
          },
        ],
      },
    );

    expect(TaskResource.getList.move.getOptimisticResponse).toBeDefined();
    expect(result.current.backlog).toHaveLength(2);
    expect(result.current.inProgress).toHaveLength(1);

    let promise: any;
    act(() => {
      promise = controller.fetch(
        TaskResource.getList.move,
        { id: '3' },
        { id: 3, status: 'in-progress' },
      );
    });

    // optimistic: should update immediately before network responds
    expect(result.current.backlog).toHaveLength(1);
    expect(result.current.backlog?.[0]?.title).toBe('Task 1');
    expect(result.current.inProgress).toHaveLength(2);
    expect(result.current.inProgress?.map((t: any) => t.title)).toEqual(
      expect.arrayContaining(['Task 2', 'My Task']),
    );
    expect(result.current.task3?.status).toEqual('in-progress');

    // after server response, should still be correct
    await act(() => promise);
    expect(result.current.backlog).toHaveLength(1);
    expect(result.current.inProgress).toHaveLength(2);
    expect(result.current.task3?.status).toEqual('in-progress');
  });

  it('extender body types should match mutation endpoint semantics', () => {
    // resource without explicit body: extenders derive from Partial<Denormalize<schema>>
    type PushBody = (typeof UserResource)['getList']['push']['body'];
    type MoveBody = (typeof UserResource)['getList']['move']['body'];
    type RemoveBody = (typeof UserResource)['getList']['remove']['body'];

    // push (POST) body should not be any
    // @ts-expect-error
    ({}) as PushBody satisfies number;
    // move (PATCH) body should not be any
    // @ts-expect-error
    ({}) as MoveBody satisfies number;
    // remove (PATCH) body should not be any
    // @ts-expect-error
    ({}) as RemoveBody satisfies number;

    // resource with explicit body: PATCH extenders should accept partial body
    interface MyBody {
      title: string;
      content: string;
    }
    const TypedResource = resource({
      path: 'http\\://test.com/articles/:id',
      schema: User,
      body: {} as MyBody,
    });

    // POST extenders: push requires full body
    () => TypedResource.getList.push({ title: 'hi', content: 'there' });
    // @ts-expect-error - push requires full body, not partial
    () => TypedResource.getList.push({ title: 'hi' });

    // PATCH extenders: move accepts partial body (like partialUpdate)
    () => TypedResource.getList.move({ id: '1' }, { title: 'hi' });
    () => TypedResource.getList.move({ id: '1' }, { content: 'there' });
    // @ts-expect-error - move rejects invalid fields
    () => TypedResource.getList.move({ id: '1' }, { invalid: 'field' });

    // PATCH extenders: remove accepts partial body
    () => TypedResource.getList.remove({ group: 'a' }, { title: 'hi' });
    // @ts-expect-error - remove rejects invalid fields
    () => TypedResource.getList.remove({ group: 'a' }, { invalid: 'field' });

    // partialUpdate also accepts partial body
    () => TypedResource.partialUpdate({ id: '1' }, { title: 'hi' });
  });

  it.each([
    {
      response: {
        id: userPayload.id,
      },
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      } as ReplyHeaders,
    },
    {
      response: '',
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'text',
      } as ReplyHeaders,
    },
  ])(
    'UserResource.delete should work with $response',
    async ({ response, headers }) => {
      mynock
        .delete(`/groups/five/users/${userPayload.id}`)
        .reply(200, (uri, body: any) => response, headers);
      const { result, waitForNextUpdate } = renderDataClient(
        () => {
          return [
            useSuspense(UserResource.get, { group: 'five', id: '5' }),
            useController(),
          ] as const;
        },
        {
          initialFixtures: [
            {
              endpoint: UserResource.get,
              args: [{ group: 'five', id: '5' }],
              response: userPayload,
            },
          ],
          resolverFixtures: [
            {
              endpoint: UserResource.get,
              args: [{ group: 'five', id: '5' }],
              response: 'not found',
              error: true,
            },
          ],
        },
      );
      // eslint-disable-next-line prefer-const
      let [user, controller] = result.current;
      expect(user.username).toBe(userPayload.username);
      await act(() => {
        controller.fetch(UserResource.delete, { group: 'five', id: '5' });
      });
      await waitForNextUpdate();
      // this means we suspended; so it hit the resolver fixture
      expect(result.error).toMatchSnapshot();

      () =>
        controller.fetch(
          UserResource.delete,
          { group: 'five', id: '5' },
          // @ts-expect-error
          { username: 'never' },
        );
      // @ts-expect-error
      () => controller.fetch(UserResource.delete);
      // @ts-expect-error
      () => controller.fetch(UserResource.delete, 1);
      () =>
        controller.fetch(
          UserResource.delete,
          // @ts-expect-error
          { sdf: 'never' },
        );
    },
  );

  it('should allow complete overrides', async () => {
    mynock
      .get(`/groups/vi/users/5`)
      .reply(200, { id: 5, title: 'hi', username2: 'bob' });

    class User2 extends Entity {
      readonly id: number | undefined = undefined;
      readonly username2: string = '';
      readonly email: string = '';
      readonly isAdmin: boolean = false;

      pk() {
        return this.id?.toString();
      }
    }
    const UserResourceExtend = {
      ...UserResource,
      get: UserResource.get.extend({
        path: 'http\\://test.com/groups/:magic/users/:id',
        schema: User2,
      }),
    };
    const { result, waitForNextUpdate } = renderDataClient(() => {
      return useSuspense(UserResourceExtend.get, { magic: 'vi', id: 5 });
    });
    await waitForNextUpdate();

    expect(result.current.username2).toBe('bob');
    // @ts-expect-error
    expect(result.current.username).toBeUndefined();
  });

  describe('unions', () => {
    const feedPayload = {
      id: '5',
      title: 'my first feed',
      type: 'link' as const,
      url: 'https://true.io',
    };

    class Feed extends Entity {
      readonly id: string = '';
      readonly title: string = '';
      readonly type: 'link' | 'post' = 'post';
      pk() {
        return this.id;
      }
    }
    class FeedLink extends Feed {
      readonly url: string = '';
      readonly type = 'link' as const;
    }
    class FeedPost extends Feed {
      readonly content: string = '';
      readonly type = 'post' as const;
    }
    const FeedUnion = new Union({ post: FeedPost, link: FeedLink }, 'type');
    const FeedResource = resource({
      path: 'http\\://test.com/feed/:id',
      schema: FeedUnion,
      Endpoint: MyEndpoint,
    });

    it('should work with detail', async () => {
      mynock.get(`/feed/${feedPayload.id}`).reply(200, feedPayload);

      const { result, waitForNextUpdate } = renderDataClient(() => {
        return useSuspense(FeedResource.get, { id: '5' });
      });
      await waitForNextUpdate();
      const feed = result.current;
      if (feed.type === 'link') {
        expect(feed.url).toBe(feedPayload.url);
        // @ts-expect-error
        expect(feed.content).toBeUndefined();
      } else {
        // this branch doesn't run - just a type test
        feed.content;
        // @ts-expect-error
        expect(feed.url).toBeUndefined();
      }
      // another type test
      // @ts-expect-error
      () => useSuspense(FeedResource.get, { sdf: '5' });

      // @ts-expect-error
      () => FeedResource.get({ id: '5', sdf: '5' });
      // @ts-expect-error
      () => FeedResource.get({ id: '5' }, 5);
    });

    it('should work with list [no args]', async () => {
      mynock.get(`/feed`).reply(200, [feedPayload]);

      const { result, waitForNextUpdate } = renderDataClient(() => {
        return useSuspense(FeedResource.getList);
      });
      await waitForNextUpdate();
      const feed = result.current[0];
      if (feed.type === 'link') {
        expect(feed.url).toBe(feedPayload.url);
        // @ts-expect-error
        expect(feed.content).toBeUndefined();
      } else {
        // this branch doesn't run - just a type test
        feed.content;
        // @ts-expect-error
        expect(feed.url).toBeUndefined();
      }
      // another type test
      // @ts-expect-error
      () => useSuspense(FeedResource.getList, 5);

      // @ts-expect-error
      () => FeedResource.getList({ id: '5' }, 5);
    });

    it('should work with getList.push [no args]', async () => {
      mynock.post(`/feed`).reply(200, (uri, body: any) => ({
        id: 5,
        ...body,
      }));

      const { result, waitForNextUpdate } = renderDataClient(() => {
        return [
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore users should useQuery() for this now.
          // Tho there is an argument for useSuspense() being able to pre-use it
          useCache(FeedResource.get, { id: '5', type: 'link' }),
          useController(),
          useQuery(FeedUnion, { id: '5', type: 'link' }),
        ] as const;
      });
      // eslint-disable-next-line prefer-const
      let [_, controller] = result.current;
      await act(() => {
        controller.fetch(FeedResource.getList.push, feedPayload);
      });
      await waitForNextUpdate();
      const feed = result.current[0];
      expect(feed).toBeDefined();
      if (!feed) throw new Error('never');
      if (feed.type === 'link') {
        expect(feed.url).toBe(feedPayload.url);
        // @ts-expect-error
        expect(feed.content).toBeUndefined();
      }
      expect(feed).toBe(result.current[2]);

      () => {
        // @ts-expect-error
        useQuery(FeedUnion, { id: '5', typed: 'link' });
        // @ts-expect-error
        useQuery(FeedUnion, { id: '5', type: 'bob' });
        // these are the 'fallback case' where it cannot determine type discriminator, so just enumerates
        useQuery(FeedUnion, { id: '5' });
      };

      () =>
        controller.fetch(
          UserResource.create,
          // @ts-expect-error
          { id: 'five' },
          { username: 'never' },
        );
      // @ts-expect-error
      () => controller.fetch(UserResource.getList.push, { username: 'never' });
      // @ts-expect-error
      () => controller.fetch(UserResource.getList.push, 1, 'hi');
      () =>
        controller.fetch(
          UserResource.getList.push,
          { group: 'five' },
          // @ts-expect-error
          { sdf: 'never' },
        );
      () =>
        controller.fetch(
          UserResource.getList.push,
          // @ts-expect-error
          { sdf: 'five' },
          { username: 'never' },
        );
    });

    it('delete endpoint should wrap Union schema with Invalidate', () => {
      // Verify the delete schema is an Invalidate instance that hoisted the Union
      const deleteSchema = FeedResource.delete.schema;
      expect(deleteSchema).toBeInstanceOf(schema.Invalidate);

      // Verify it properly hoisted the Union's inner schemas (not single schema anymore)
      expect((deleteSchema as any).isSingleSchema).toBe(false);

      // Verify it has the Union's entities
      expect((deleteSchema as any).schema).toEqual({
        post: FeedPost,
        link: FeedLink,
      });
    });

    it('delete should invalidate Union entity from cache', async () => {
      mynock
        .get(`/feed/${feedPayload.id}`)
        .reply(200, feedPayload)
        .delete(`/feed/${feedPayload.id}`)
        .reply(200, feedPayload);

      const throws: Promise<any>[] = [];
      const { result, waitForNextUpdate, waitFor, controller } =
        renderDataClient(() => {
          try {
            return useSuspense(FeedResource.get, { id: feedPayload.id });
          } catch (e: any) {
            if (typeof e.then === 'function') {
              if (e !== throws[throws.length - 1]) {
                throws.push(e);
              }
            }
            throw e;
          }
        });
      expect(result.current).toBeUndefined();
      await waitForNextUpdate();
      let data = result.current;
      expect(data).toBeInstanceOf(FeedLink);
      expect(data.title).toBe(feedPayload.title);
      // react 19 suspends twice
      expect(throws.length).toBeGreaterThanOrEqual(1);

      mynock
        .persist()
        .get(`/feed/${feedPayload.id}`)
        .reply(200, { ...feedPayload, title: 'refetched' });

      await act(async () => {
        await controller.fetch(FeedResource.delete, { id: feedPayload.id });
      });
      // Should have suspended after delete (entity invalidated)
      expect(throws.length).toBeGreaterThanOrEqual(2);
      await Promise.race([
        waitFor(() => expect(data.title).toBe('refetched')),
        throws[throws.length - 1],
      ]);
      data = result.current;
      expect(data).toBeInstanceOf(FeedLink);
    });
  });

  it('UserResource.getList.push.extends() should work', async () => {
    interface CreateDeviceBody {
      username: string;
    }
    interface UserInterface {
      readonly id: number | undefined;
      readonly username: string;
      readonly email: string;
      readonly isAdmin: boolean;
    }

    const createUser = UserResource.getList.push.extend({
      update: (newId, params) => {
        return {
          [UserResource.getList.key({ group: params.group })]: (
            prevResponse = { items: [] },
          ) => ({
            items: [...prevResponse.items, newId],
          }),
        };
      },
      //searchParams: undefined as any,
      body: {} as CreateDeviceBody,
      schema: User,
      sideEffect: true,
      process(...args: any) {
        return UserResource.getList.push.process.apply(
          this,
          args,
        ) as UserInterface;
      },
    });
    const ctrl = new Controller();
    () => ctrl.fetch(createUser, { group: 'hi' }, { username: 'bob' });
    () => createUser({ group: 'hi' }, { username: 'bob' });
    // @ts-expect-error
    () => createUser({ group: 'hi', id: 'what' }, { username: 'bob' });
    // @ts-expect-error
    () => createUser({ group: 'hi' });
    // @ts-expect-error
    () => createUser.url({ group: 'hi', id: 'what' }, { username: 'bob' });
    expect(createUser.url({ group: 'hi' }, {} as any)).toMatchInlineSnapshot(
      `"http://test.com/groups/hi/users"`,
    );
  });

  it('UserResource.getList.push.extends() should work with zero urlParams', async () => {
    const UserResource = resource({
      path: 'http\\://test.com/users/:id',
      schema: User,
      Endpoint: MyEndpoint,
    });
    interface CreateDeviceBody {
      username: string;
    }
    interface UserInterface {
      readonly id: number | undefined;
      readonly username: string;
      readonly email: string;
      readonly isAdmin: boolean;
    }

    const createUser = UserResource.getList.push.extend({
      update: newId => {
        return {
          [UserResource.getList.key()]: (prevResponse = { items: [] }) => ({
            items: [...prevResponse.items, newId],
          }),
        };
      },
      //searchParams: undefined as any,
      body: {} as CreateDeviceBody,
      schema: User,
      sideEffect: true,
      process(...args: any) {
        return UserResource.getList.push.process.apply(
          this,
          args,
        ) as UserInterface;
      },
    });
    const ctrl = new Controller();
    () => ctrl.fetch(createUser, { username: 'bob' });
    () => createUser({ username: 'bob' });
    // @ts-expect-error
    () => createUser({ id: 'what' }, { username: 'bob' });
    // @ts-expect-error
    () => createUser({ id: 'what' });
    // @ts-expect-error
    () => createUser.url({ id: 'what' }, { username: 'bob' });
    expect(createUser.url({} as any)).toMatchInlineSnapshot(
      `"http://test.com/users"`,
    );
  });

  it('getList.push should use custom lifecycle methods of getList', async () => {
    mynock.post(`/users`).reply(201, (uri, body: any) => ({
      ...body,
      id: 5,
    }));
    const UserResource = resource({
      path: '/users/:id',
      schema: User,
      optimistic: true,
    }).extend(Base => ({
      getList: Base.getList.extend({
        getRequestInit(body) {
          if (body) {
            return Base.getList.getRequestInit.call(this, {
              id: Math.random(),
              isAdmin: true,
              ...body,
            });
          }
          return Base.getList.getRequestInit.call(this, body);
        },
      }),
    }));

    const { controller, result } = renderDataClient(
      () => {
        return useSuspense(UserResource.getList);
      },
      {
        initialFixtures: [
          {
            endpoint: UserResource.getList,
            args: [],
            response: [],
          },
        ],
      },
    );
    await act(async () => {
      await controller.fetch(UserResource.getList.push, { username: 'bob' });
    });
    expect(result.current.length).toBe(1);
    // this is set in our override
    expect(result.current[0].isAdmin).toBe(true);
  });

  it('searchParams are used in Queries based on getList.schema', () => {
    class Todo extends Entity {
      id = '';
      readonly userId: number = 0;
      readonly title: string = '';
      readonly completed: boolean = false;

      static key = 'Todo';

      pk() {
        return this.id;
      }
    }

    const TodoResource = resource({
      path: '/todos/:id',
      schema: Todo,
      optimistic: true,
      searchParams: {} as { userId?: string | number } | undefined,
    });

    const queryRemainingTodos = new Query(
      TodoResource.getList.schema,
      entries => entries.filter(todo => !todo.completed).length,
    );

    () => useQuery(queryRemainingTodos, { userId: 1 });
    () => useQuery(queryRemainingTodos);
    // @ts-expect-error
    () => useQuery(queryRemainingTodos, { user: 1 });
    // @ts-expect-error
    () => useQuery(queryRemainingTodos, 5);
    // @ts-expect-error
    () => useQuery(queryRemainingTodos, { userId: 1 }, 5);
  });

  describe('nonFilterArgumentKeys pass-through', () => {
    it('supports function form', () => {
      const TodoResource = resource({
        path: '/todos/:id',
        searchParams: {} as { userId?: string; orderBy?: string } | undefined,
        schema: User,
        nonFilterArgumentKeys: key => key === 'orderBy',
      });

      expect(
        (TodoResource.getList.schema as any).nonFilterArgumentKeys('orderBy'),
      ).toBe(true);
      expect(
        (TodoResource.getList.schema as any).nonFilterArgumentKeys('userId'),
      ).toBe(false);
    });

    it('supports RegExp form', () => {
      const TodoResource = resource({
        path: '/todos/:id',
        searchParams: {} as { userId?: string; orderBy?: string } | undefined,
        schema: User,
        nonFilterArgumentKeys: /orderBy/,
      });

      expect(
        (TodoResource.getList.schema as any).nonFilterArgumentKeys('orderBy'),
      ).toBe(true);
      expect(
        (TodoResource.getList.schema as any).nonFilterArgumentKeys('userId'),
      ).toBe(false);
    });

    it('supports array form', () => {
      const TodoResource = resource({
        path: '/todos/:id',
        searchParams: {} as { userId?: string; orderBy?: string } | undefined,
        schema: User,
        nonFilterArgumentKeys: ['orderBy'],
      });

      expect(
        (TodoResource.getList.schema as any).nonFilterArgumentKeys('orderBy'),
      ).toBe(true);
      expect(
        (TodoResource.getList.schema as any).nonFilterArgumentKeys('userId'),
      ).toBe(false);
    });
  });

  describe('warnings', () => {
    let warnSpy: jest.Spied<typeof console.warn>;
    afterEach(() => {
      warnSpy.mockRestore();
    });
    beforeEach(() => {
      warnSpy = jest.spyOn(global.console, 'warn').mockImplementation(() => {});
    });

    it('should warn when mis-capitalizing options', () => {
      resource({
        path: 'http\\://test.com/users/:id',
        schema: User,
        endpoint: MyEndpoint,
      });
      expect(warnSpy).toHaveBeenCalled();
      expect(warnSpy.mock.calls).toMatchSnapshot();
    });
    it('should warn when mis-capitalizing options', () => {
      class MyCollection<
        S extends any[] | PolymorphicInterface = any,
        Args extends any[] = DefaultArgs,
        Parent = any,
      > extends schema.Collection<S, Args, Parent> {
        // getList.push should add to Collections regardless of its 'orderBy' argument
        // in other words: `orderBy` is a non-filtering argument - it does not influence which results are returned
        nonFilterArgumentKeys(key: string) {
          return key === 'orderBy';
        }
      }
      resource({
        path: 'http\\://test.com/users/:id',
        schema: User,
        collection: MyCollection,
      });
      expect(warnSpy).toHaveBeenCalled();
      expect(warnSpy.mock.calls).toMatchSnapshot();
    });
  });
});
