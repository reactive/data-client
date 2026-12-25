// eslint-env jest
import {
  INVALID,
  Schema,
  normalize,
  MemoPolicy as POJOPolicy,
} from '@data-client/normalizr';
import { MemoPolicy as ImmPolicy } from '@data-client/normalizr/imm';
import { IDEntity } from '__tests__/new';
import { fromJS } from 'immutable';

import SimpleMemoCache, { fromJSEntities } from './denormalize';
import { schema, Invalidate, Union } from '../..';
import Entity from '../Entity';

let dateSpy: jest.Spied<any>;
beforeAll(() => {
  dateSpy = jest
    .spyOn(global.Date, 'now')
    .mockImplementation(() => new Date('2019-05-14T11:01:58.135Z').valueOf());
});
afterAll(() => {
  dateSpy.mockRestore();
});

describe(`${schema.Invalidate.name} normalization`, () => {
  test('throws if not given an entity', () => {
    // @ts-expect-error
    expect(() => new Invalidate()).toThrow();
  });

  test('normalizes an object', () => {
    class User extends IDEntity {}

    expect(
      normalize(new Invalidate(User), { id: '1', type: 'users' }),
    ).toMatchSnapshot();
  });

  test('invalidates pks given by themselves', () => {
    class MyEntity extends IDEntity {}
    expect(normalize(new Invalidate(MyEntity), '1')).toMatchSnapshot();
    expect(
      normalize(new schema.Array(new Invalidate(MyEntity)), ['1', '2']),
    ).toMatchSnapshot();
  });

  test('invalidates number pks within array', () => {
    class MyEntity extends IDEntity {}
    // Numbers work when inside arrays (bypasses entry-point type validation)
    expect(
      normalize(new schema.Array(new Invalidate(MyEntity)), [1, 2, 3]),
    ).toMatchSnapshot();
  });

  test('passes falsy values and true through', () => {
    class MyEntity extends IDEntity {}
    const { result, entities } = normalize(
      {
        a: new Invalidate(MyEntity),
        b: new Invalidate(MyEntity),
        c: new Invalidate(MyEntity),
      },
      { a: '', b: 0, c: true },
    );
    expect(result).toEqual({ a: '', b: 0, c: true });
    expect(entities).toEqual({});
  });

  test('does not query', () => {
    class User extends IDEntity {}

    expect(
      new Invalidate(User).queryKey([{ id: 5 }], () => undefined, {
        getEntity: () => undefined,
        getIndex: () => undefined,
      }),
    ).toBeUndefined();
  });

  it('should throw a custom error if data does not include pk', () => {
    class MyEntity extends Entity {
      readonly name: string = '';
      readonly secondthing: string = '';
      pk() {
        return this.name;
      }
    }
    function normalizeBad() {
      normalize(new Invalidate(MyEntity), { secondthing: 'hi' });
    }
    expect(normalizeBad).toThrowErrorMatchingSnapshot();
  });

  it('should throw a custom error if data does not include pk (serializes pk)', () => {
    class MyEntity extends Entity {
      readonly name: string = '';
      readonly secondthing: string = '';
      pk() {
        return `${this.name}`;
      }
    }
    function normalizeBad() {
      normalize(new Invalidate(MyEntity), { secondthing: 'hi' });
    }
    expect(normalizeBad).toThrowErrorMatchingSnapshot();
  });

  describe('with Union schema', () => {
    class User extends IDEntity {
      readonly type: string = 'users';
    }
    class Group extends IDEntity {
      readonly type: string = 'groups';
    }

    test('normalizes a union object with string schemaAttribute', () => {
      const invalidateUnion = new Invalidate(
        { users: User, groups: Group },
        'type',
      );

      expect(
        normalize(invalidateUnion, { id: '1', type: 'users' }),
      ).toMatchSnapshot();
      expect(
        normalize(invalidateUnion, { id: '2', type: 'groups' }),
      ).toMatchSnapshot();
    });

    test('normalizes a union object with function schemaAttribute', () => {
      const invalidateUnion = new Invalidate(
        { users: User, groups: Group },
        (input: any) => input.type,
      );

      expect(
        normalize(invalidateUnion, { id: '1', type: 'users' }),
      ).toMatchSnapshot();
      expect(
        normalize(invalidateUnion, { id: '2', type: 'groups' }),
      ).toMatchSnapshot();
    });

    test('normalizes array of Invalidate unions', () => {
      const invalidateUnion = new Invalidate(
        { users: User, groups: Group },
        'type',
      );

      expect(
        normalize(new schema.Array(invalidateUnion), [
          { id: '1', type: 'users' },
          { id: '2', type: 'groups' },
        ]),
      ).toMatchSnapshot();
    });

    test('returns input when schema attribute does not match', () => {
      const invalidateUnion = new Invalidate(
        { users: User, groups: Group },
        'type',
      );

      // 'unknown' type doesn't match any schema - returns input unchanged
      const result = normalize(invalidateUnion, {
        id: '1',
        type: 'unknown',
      });
      expect(result.result).toEqual({ id: '1', type: 'unknown' });
      expect(result.entities).toEqual({});
    });

    describe('when the input has no type', () => {
      const members = new Union({ users: User, groups: Group }, 'type');
      const invalidateMembers = [new Invalidate(members)];
      const store = (list: { id: string; type: string }[]) =>
        normalize([members], list);
      const users = [
        { id: '1', type: 'users' },
        { id: '2', type: 'users' },
      ];

      test.each([
        ['an object', { id: '3' }],
        ['a string', '3'],
        ['a number', 3],
      ])('invalidates the stored entity given %s', (_, input) => {
        const { result, entities } = normalize(
          invalidateMembers,
          [input],
          [],
          store([...users, { id: '3', type: 'groups' }]),
        );
        expect(result).toEqual([{ id: '3', schema: 'groups' }]);
        expect(entities.Group?.['3']).toEqual(expect.any(Symbol));
        expect(Object.keys(entities.User ?? {})).toEqual(['1', '2']);
      });

      test.each([
        ['one type is', [{ id: '3', type: 'groups' }]],
        [
          'both types are',
          [
            { id: '3', type: 'groups' },
            { id: '3', type: 'users' },
          ],
        ],
      ])('uses the type its parent gives a pk when %s stored', (_, list) => {
        const { result, entities } = normalize(
          {
            id: new Invalidate(
              { users: User, groups: Group },
              (_input: any, parent: any) => parent.type,
            ),
          },
          { id: '3', type: 'users' },
          [],
          store(list),
        );
        expect(result).toEqual({
          id: { id: '3', schema: 'users' },
          type: 'users',
        });
        expect(entities.User?.['3']).toEqual(expect.any(Symbol));
        expect(entities.Group?.['3']).toMatchObject({ id: '3' });
      });

      test.each([
        ["can't read a pk", (input: any) => input.type.toLowerCase()],
        [
          'has a default',
          (input: any) => (input.type === 'users' ? 'users' : 'groups'),
        ],
      ])('looks in the store when the type function %s', (_, getType) => {
        const { result } = normalize(
          [new Invalidate({ users: User, groups: Group }, getType)],
          ['1'],
          [],
          store(users),
        );
        expect(result).toEqual([{ id: '1', schema: 'users' }]);
      });

      test('returns input when no entity is stored', () => {
        const state = store(users);
        const once = normalize(invalidateMembers, ['1', '9'], [], state);
        expect(once.result).toEqual([{ id: '1', schema: 'users' }, '9']);
        // already invalid
        expect(normalize(invalidateMembers, ['1'], [], once).result).toEqual([
          '1',
        ]);
      });

      test('throws when several types have the pk stored', () => {
        const state = store([...users, { id: '1', type: 'groups' }]);
        expect(() => normalize(invalidateMembers, ['1'], [], state)).toThrow(
          'users, groups all have this pk',
        );
      });

      test('throws when no type gets a pk', () => {
        expect(() =>
          normalize(invalidateMembers, [{ message: 'Deleted' }]),
        ).toThrow('Missing usable primary key');
      });
    });

    test('normalizes with Union instance argument', () => {
      const myUnion = new Union({ users: User, groups: Group }, 'type');
      const invalidate = new Invalidate(myUnion);

      expect(
        normalize(invalidate, { id: '1', type: 'users' }),
      ).toMatchSnapshot();
      expect(
        normalize(invalidate, { id: '2', type: 'groups' }),
      ).toMatchSnapshot();
    });

    test('normalizes array with Union instance argument', () => {
      const myUnion = new Union({ users: User, groups: Group }, 'type');
      const invalidate = new Invalidate(myUnion);

      expect(
        normalize(new schema.Array(invalidate), [
          { id: '1', type: 'users' },
          { id: '2', type: 'groups' },
        ]),
      ).toMatchSnapshot();
    });
  });
});

describe(`${schema.Invalidate.name} denormalization`, () => {
  class User extends IDEntity {
    readonly username: string = '';
    readonly type: string = '';
  }
  const entities = {
    User: {
      '1': User.fromJS({ id: '1', username: 'Janey', type: 'users' }),
    },
  };

  test('denormalizes an object in the same manner as the Entity', () => {
    const user = new SimpleMemoCache(POJOPolicy).denormalize(
      new Invalidate(User),
      '1',
      entities,
    );
    expect(user).not.toEqual(expect.any(Symbol));
    if (typeof user === 'symbol') return;
    expect(user).toBeDefined();
    expect(user).toBeInstanceOf(User);
    expect(user?.username).toBe('Janey');
    // Immutable version
    const userImm = new SimpleMemoCache(ImmPolicy).denormalize(
      new Invalidate(User),
      '1',
      fromJSEntities(entities),
    );
    expect(userImm).not.toEqual(expect.any(Symbol));
    if (typeof userImm === 'symbol') return;
    expect(userImm).toBeDefined();
    expect(userImm).toBeInstanceOf(User);
    expect(userImm?.username).toBe('Janey');
  });

  describe.each([
    ['direct', <T>(data: T) => data, <T>(data: T) => data, POJOPolicy],
    ['immutable', fromJS, fromJSEntities, ImmPolicy],
  ])(`input (%s)`, (_, createInput, createEntities, Delegate) => {
    describe.each([
      [
        'class',
        <T extends Schema>(sch: T) => new schema.Array(sch),
        <T extends Record<string, any>>(sch: T) => new schema.Object(sch),
        new SimpleMemoCache(Delegate).denormalize,
      ],
      [
        'object, direct',
        <T extends Schema>(sch: T) => [sch],
        <T extends Record<string, any>>(sch: T) => sch,
        new SimpleMemoCache(Delegate).denormalize,
      ],
    ])(
      `schema construction (%s)`,
      (_, createArray, createObject, denormalize) => {
        test('denormalizes deleted entities as symbol', () => {
          const user = denormalize(
            new Invalidate(User),
            '1',
            createInput({
              User: { '1': INVALID },
            }),
          );
          expect(user).toEqual(expect.any(Symbol));

          expect(
            denormalize(
              createObject({ data: new Invalidate(User) }),
              createInput({ data: '1' }),
              createEntities({
                User: { '1': INVALID },
              }),
            ),
          ).toEqual(expect.any(Symbol));
        });

        test('denormalize removes deleted entries in array', () => {
          expect(
            denormalize(
              createArray(createObject({ data: new Invalidate(User) })),
              createInput([{ data: '1' }]),
              createEntities({
                User: { '1': INVALID },
              }),
            ),
          ).toMatchSnapshot();
          expect(
            denormalize(
              createArray(createObject({ data: User })),
              createInput([{ data: '1' }]),
              createEntities({
                User: { '1': INVALID },
              }),
            ),
          ).toMatchSnapshot();
        });

        test('denormalize sets undefined entities that are not present', () => {
          expect(
            denormalize(
              createArray(createObject({ data: new Invalidate(User) })),
              createInput([{ data: '1' }]),
              createEntities({}),
            ),
          ).toMatchSnapshot();

          expect(
            denormalize(
              createArray(createObject({ data: User })),
              createInput([{ data: '1' }]),
              createEntities({}),
            ),
          ).toMatchSnapshot();

          expect(
            denormalize(
              createObject({ data: User }),
              createInput({ data: '1' }),
              createEntities({}),
            ),
          ).toMatchSnapshot();
        });
      },
    );
  });

  describe('with Union schema', () => {
    class UserDenorm extends IDEntity {
      readonly username: string = '';
      readonly type: string = 'users';
    }
    class GroupDenorm extends IDEntity {
      readonly groupname: string = '';
      readonly type: string = 'groups';
    }

    const unionEntities = {
      UserDenorm: {
        '1': UserDenorm.fromJS({ id: '1', username: 'Alice', type: 'users' }),
        '3': UserDenorm.fromJS({ id: '3', username: 'Charlie', type: 'users' }),
      },
      GroupDenorm: {
        '2': GroupDenorm.fromJS({
          id: '2',
          groupname: 'Admins',
          type: 'groups',
        }),
      },
    };

    test('denormalizes a union entity', () => {
      const invalidateUnion = new Invalidate(
        { users: UserDenorm, groups: GroupDenorm },
        'type',
      );
      const user = new SimpleMemoCache(POJOPolicy).denormalize(
        invalidateUnion,
        { id: '1', schema: 'users' },
        unionEntities,
      );
      expect(user).not.toEqual(expect.any(Symbol));
      if (typeof user === 'symbol') return;
      expect(user).toBeInstanceOf(UserDenorm);
      expect((user as any).username).toBe('Alice');

      const group = new SimpleMemoCache(POJOPolicy).denormalize(
        invalidateUnion,
        { id: '2', schema: 'groups' },
        unionEntities,
      );
      expect(group).not.toEqual(expect.any(Symbol));
      if (typeof group === 'symbol') return;
      expect(group).toBeInstanceOf(GroupDenorm);
      expect((group as any).groupname).toBe('Admins');
    });

    test('denormalizes invalidated union entity as symbol', () => {
      const invalidateUnion = new Invalidate(
        { users: UserDenorm, groups: GroupDenorm },
        'type',
      );
      const user = new SimpleMemoCache(POJOPolicy).denormalize(
        invalidateUnion,
        { id: '1', schema: 'users' },
        {
          UserDenorm: { '1': INVALID },
          GroupDenorm: {},
        },
      );
      expect(user).toEqual(expect.any(Symbol));
    });

    test('denormalizes with Union instance argument', () => {
      const myUnion = new Union(
        { users: UserDenorm, groups: GroupDenorm },
        'type',
      );
      const invalidate = new Invalidate(myUnion);

      const user = new SimpleMemoCache(POJOPolicy).denormalize(
        invalidate,
        { id: '1', schema: 'users' },
        unionEntities,
      );
      expect(user).not.toEqual(expect.any(Symbol));
      if (typeof user === 'symbol') return;
      expect(user).toBeInstanceOf(UserDenorm);
      expect((user as any).username).toBe('Alice');

      const group = new SimpleMemoCache(POJOPolicy).denormalize(
        invalidate,
        { id: '2', schema: 'groups' },
        unionEntities,
      );
      expect(group).not.toEqual(expect.any(Symbol));
      if (typeof group === 'symbol') return;
      expect(group).toBeInstanceOf(GroupDenorm);
      expect((group as any).groupname).toBe('Admins');
    });

    test('denormalizes invalidated Union instance entity as symbol', () => {
      const myUnion = new Union(
        { users: UserDenorm, groups: GroupDenorm },
        'type',
      );
      const invalidate = new Invalidate(myUnion);

      const user = new SimpleMemoCache(POJOPolicy).denormalize(
        invalidate,
        { id: '1', schema: 'users' },
        {
          UserDenorm: { '1': INVALID },
          GroupDenorm: {},
        },
      );
      expect(user).toEqual(expect.any(Symbol));
    });
  });
});
