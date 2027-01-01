// Type-level regression tests for adding to a Collection (push, unshift, resource().create)
// or taking items out of it (remove, move):
// a list body resolves a list, a single body resolves one item.
// Each @ts-expect-error line must keep erroring; plain lines must keep compiling.
import {
  Controller,
  type EndpointInterface,
  type EndpointUpdateFunction,
} from '@data-client/core';
import type {
  EntityInterface,
  PolymorphicInterface,
} from '@data-client/endpoint';

import {
  Collection,
  Endpoint,
  Entity,
  RestEndpoint,
  resource,
  schema,
  Union,
  unshift,
  type CollectionOptions,
  type Denormalize,
  type DenormalizeNullable,
  type Normalize,
} from '@data-client/rest';

class Todo extends Entity {
  id = 0;
  userId = 0;
  title = '';
}
const TodoResource = resource({
  path: '/todos/:id',
  searchParams: {} as { userId?: string | number } | undefined,
  schema: Todo,
});
const ctrl = new Controller();

type Equals<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true
  : false;
/** Compiles only when value's type is exactly T */
function expectType<T>() {
  return <V>(value: V, _exact: Equals<T, V>) => value;
}

export async function listBody() {
  const pushed = await ctrl.fetch(TodoResource.getList.push, [
    { title: 'a' },
    { title: 'b' },
  ]);
  expectType<Todo[]>()(pushed, true);

  const unshifted = await ctrl.fetch(TodoResource.getList.unshift, [
    { title: 'a' },
  ]);
  expectType<Todo[]>()(unshifted, true);
  // create (deprecated) resolves the list it sends too, like any endpoint with an adder schema
  const created = await ctrl.fetch(TodoResource.create, [{ title: 'a' }]);
  expectType<Todo[]>()(created, true);
  const withParams = await ctrl.fetch(
    TodoResource.getList.push,
    { userId: 1 },
    [{ title: 'a' }],
  );
  expectType<Todo[]>()(withParams, true);
  const empty = await ctrl.fetch(TodoResource.getList.push, []);
  expectType<Todo[]>()(empty, true);
}

export async function singleBody() {
  const pushed = await ctrl.fetch(TodoResource.getList.push, { title: 'a' });
  expectType<Todo>()(pushed, true);
  const created = await ctrl.fetch(TodoResource.create, { title: 'a' });
  expectType<Todo>()(created, true);
  const withParams = await ctrl.fetch(
    TodoResource.getList.unshift,
    { userId: 1 },
    { title: 'a' },
  );
  expectType<Todo>()(withParams, true);
  // FormData, a body that may be either, and an untyped body keep resolving one item
  const form = await ctrl.fetch(TodoResource.create, new FormData());
  expectType<Todo>()(form, true);
  const either = {} as Partial<Todo> | Partial<Todo>[];
  const maybe = await ctrl.fetch(TodoResource.create, either);
  expectType<Todo>()(maybe, true);
  const untyped: any = { title: 'a' };
  const fromAny = await ctrl.fetch(TodoResource.getList.push, untyped);
  expectType<Todo>()(fromAny, true);
  const fromAnyParams = await ctrl.fetch(
    TodoResource.getList.push,
    { userId: 1 },
    untyped,
  );
  expectType<Todo>()(fromAnyParams, true);
}

export async function unionBody() {
  type TodoInput = { title: string } & (
    { userId: number; email: null } | { userId: null; email: string }
  );
  const UnionResource = resource({
    path: '/todos/:id',
    schema: Todo,
    body: {} as TodoInput,
  });
  const input = {} as TodoInput;
  const pushed = await ctrl.fetch(UnionResource.getList.push, input);
  expectType<Todo>()(pushed, true);
  const pushedList = await ctrl.fetch(UnionResource.getList.push, [input]);
  expectType<Todo[]>()(pushedList, true);
  UnionResource.getList.push(input);
  UnionResource.getList.unshift([input, input]);
  UnionResource.getList.push({} as TodoInput | TodoInput[]);
}

export async function customAdder() {
  // a hand-built endpoint with an adder schema, not resource()'s getList.push
  const addTodos = new RestEndpoint({
    path: '/todos',
    method: 'POST',
    schema: new Collection([Todo]).push,
    body: {} as Partial<Todo> | Partial<Todo>[],
  });
  const many = await ctrl.fetch(addTodos, [{ title: 'a' }]);
  expectType<Todo[]>()(many, true);
  const one = await ctrl.fetch(addTodos, { title: 'a' });
  expectType<Todo>()(one, true);
}

export function badArgs() {
  // @ts-expect-error not a Todo field
  ctrl.fetch(TodoResource.getList.push, { titel: 'a' });
  // @ts-expect-error not a Todo field
  ctrl.fetch(TodoResource.getList.push, [{ title: 'a', extra: 1 }]);
  ctrl.fetch(
    TodoResource.getList.push,
    // @ts-expect-error not a search param
    { userId: 1, extra: 1 },
    [{ title: 'a' }],
  );
  // @ts-expect-error title is a string
  ctrl.fetch(TodoResource.getList.push, [{ title: 5 }]);
  // @ts-expect-error id is a string or number
  ctrl.fetch(TodoResource.get, { id: true });
}

export async function otherSchemas() {
  // a Collection already resolves a list, even when its body is a list
  const replace = new RestEndpoint({
    path: '/todos',
    method: 'PUT',
    body: [] as Partial<Todo>[],
    schema: TodoResource.getList.schema,
  });
  const replaced = await ctrl.fetch(replace, [{ title: 'a' }]);
  expectType<Todo[]>()(replaced, true);

  const bulk = new RestEndpoint({
    path: '/todos',
    method: 'POST',
    body: [] as Partial<Todo>[],
    schema: TodoResource.getList.schema.push,
  });
  const added = await ctrl.fetch(bulk, [{ title: 'a' }]);
  expectType<Todo[]>()(added, true);

  const noSchema = new RestEndpoint({
    path: '/todos',
    method: 'POST',
    body: [] as Partial<Todo>[],
  });
  const raw = await ctrl.fetch(noSchema, [{ title: 'a' }]);
  expectType<any>()(raw, true);
}

class Group extends Entity {
  id = 0;
  name = '';
}
export async function polymorphic() {
  const members = new RestEndpoint({
    path: '/members',
    schema: new Collection(
      new schema.Array(
        { todos: Todo, groups: Group },
        (input: { type: 'todos' | 'groups' }) => input.type,
      ),
    ),
  });
  const added = await ctrl.fetch(members.push, [{ title: 'a' }]);
  expectType<(Todo | Group)[]>()(added, true);
  const one = await ctrl.fetch(members.push, { name: 'a' });
  expectType<Todo | Group>()(one, true);
  const removed = await ctrl.fetch(members.remove, [{ id: 1 }]);
  expectType<(Todo | Group)[]>()(removed, true);
  const removedOne = await ctrl.fetch(members.remove, { id: 1 });
  expectType<Todo | Group>()(removedOne, true);
  expectType<Todo | Group>()(
    {} as Denormalize<typeof members.schema.push>,
    true,
  );
  expectType<Todo | Group | undefined>()(
    {} as DenormalizeNullable<typeof members.schema.push>,
    true,
  );
}

export async function removes() {
  const list = new RestEndpoint({
    path: '/todos',
    schema: new Collection([Todo]),
  });
  const many = await ctrl.fetch(list.remove, [{ id: 1 }, { id: 2 }]);
  expectType<Todo[]>()(many, true);
  const one = await ctrl.fetch(list.remove, { id: 1 });
  expectType<Todo>()(one, true);
  const withParams = await ctrl.fetch(
    TodoResource.getList.remove,
    { userId: 1 },
    [{ id: 1 }],
  );
  expectType<Todo[]>()(withParams, true);
  // the docs' DELETE that takes the item out of its lists too
  const deleteAndRemove = TodoResource.delete.extend({
    schema: TodoResource.getList.schema.remove,
  });
  const deleted = await ctrl.fetch(deleteAndRemove, { id: 1 });
  expectType<Todo>()(deleted, true);
  // @ts-expect-error not a Todo field
  ctrl.fetch(list.remove, { idd: 1 });
  // @ts-expect-error not a Todo field
  ctrl.fetch(list.remove, [{ id: 1, extra: 1 }]);
}

export async function moves() {
  const one = await ctrl.fetch(
    TodoResource.getList.move,
    { id: 1 },
    { userId: 2 },
  );
  expectType<Todo>()(one, true);
  const moveMany = new RestEndpoint({
    path: '/todos',
    method: 'PATCH',
    body: [] as Partial<Todo>[],
    schema: TodoResource.getList.schema.move,
  });
  const many = await ctrl.fetch(moveMany, [{ id: 1, userId: 2 }]);
  expectType<Todo[]>()(many, true);
}

// a list argument isn't always a list of items; the typed response tells
export async function listArguments(response: unknown, flag: boolean) {
  const { move, push } = TodoResource.getList.schema;
  const moveOne = new Endpoint(
    async ([id, userId]: [number, number]) => ({ id, userId }),
    { schema: move, sideEffect: true },
  );
  const one = await ctrl.fetch(moveOne, [1, 2]);
  expectType<Todo>()(one, true);
  // @ts-expect-error takes two numbers
  ctrl.fetch(moveOne, [1, '2']);
  const moveMany = new Endpoint(
    async (ids: number[]) => ids.map(id => ({ id, userId: 2 })),
    { schema: move, sideEffect: true },
  );
  const many = await ctrl.fetch(moveMany, [1, 2]);
  expectType<Todo[]>()(many, true);
  const moveTwo = new Endpoint(
    async ([id, otherId]: [number, number]) => [{ id }, { id: otherId }],
    { schema: move, sideEffect: true },
  );
  const either = await ctrl.fetch(flag ? moveOne : moveTwo, [1, 2]);
  expectType<Todo | Todo[]>()(either, true);
  const moveAny = new Endpoint(
    async (ids: number[]) =>
      ids.length === 1 ? { id: ids[0] } : ids.map(id => ({ id })),
    { schema: move, sideEffect: true },
  );
  const oneOrMany = await ctrl.fetch(moveAny, [1]);
  expectType<Todo | Todo[]>()(oneOrMany, true);
  const moveOrNothing = new Endpoint(
    async (ids: number[]) => (flag ? ids.map(id => ({ id })) : undefined),
    { schema: move, sideEffect: true },
  );
  const manyOrNothing = await ctrl.fetch(moveOrNothing, [1]);
  expectType<Todo[]>()(manyOrNothing, true);
  const moveSilently = new Endpoint(async (ids: number[]) => null, {
    schema: move,
    sideEffect: true,
  });
  const silent = await ctrl.fetch(moveSilently, [1]);
  expectType<Todo[]>()(silent, true);
  const moveVoid = new Endpoint(async (ids: number[]) => {}, {
    schema: move,
    sideEffect: true,
  });
  const nothing = await ctrl.fetch(moveVoid, [1]);
  expectType<Todo[]>()(nothing, true);
  const pushBroad = new Endpoint(
    async (todos: Partial<Todo>[]): Promise<object> => todos,
    { schema: push, sideEffect: true },
  );
  const broad = await ctrl.fetch(pushBroad, [{ title: 'a' }]);
  expectType<Todo[]>()(broad, true);
  const movePartial = new Endpoint(
    async ([id]: [number, number]): Promise<Partial<Todo>> => ({ id }),
    { schema: move, sideEffect: true },
  );
  const partial = await ctrl.fetch(movePartial, [1, 2]);
  expectType<Todo>()(partial, true);
  const pushUntyped = new Endpoint(async (todos: Partial<Todo>[]) => response, {
    schema: push,
    sideEffect: true,
  });
  const untyped = await ctrl.fetch(pushUntyped, [{ title: 'a' }]);
  expectType<Todo[]>()(untyped, true);
}

// the store gives update the refs of all removed or moved items, also for one item
export function updateCallbacks() {
  const todos = new Collection([Todo]);
  const feed = new Collection([
    new Union(
      { todo: Todo, group: Group },
      (input: { type: 'todo' | 'group' }) => input.type,
    ),
  ]);
  const removeTodo = new Endpoint(async (body: any) => body, {
    schema: todos.remove,
    sideEffect: true,
  });
  const moveMember = new Endpoint(async (body: any) => body, {
    schema: feed.move,
    sideEffect: true,
  });
  const onRemove: EndpointUpdateFunction<typeof removeTodo> = ids => {
    expectType<string[]>()(ids, true);
    return {};
  };
  const onMove: EndpointUpdateFunction<typeof moveMember> = refs => {
    expectType<{ id: string; schema: 'todo' | 'group' }[]>()(refs, true);
    return {};
  };
  return [onRemove, onMove];
}

// rows are found by their identity, so a list of plain object rows isn't accepted
export function memberIdentity() {
  const rows = new Collection([new schema.Object({ todo: Todo })]);
  // @ts-expect-error
  ctrl.set(rows.remove, {}, [{ todo: { id: 1 } }]);
  // @ts-expect-error
  ctrl.set(rows.move, {}, [{ todo: { id: 1 } }]);
  ctrl.set(rows.push, {}, [{ todo: { id: 1 } }]);
  const cells = new Collection([
    new schema.Scalar({
      lens: args => args[0]?.lens,
      key: 'lens',
      entity: Todo,
    }),
  ]);
  ctrl.set(cells.remove, { lens: 'a' }, [{ id: 1 }, { id: 2 }]);
  ctrl.set(cells.remove, { lens: 'a' }, { id: 1 });
  ctrl.set(cells.push, { lens: 'a' }, [{ id: 1, score: 5 }]);
  ctrl.set(cells.push, { lens: 'a' }, { id: 1, call: 5 });
  // @ts-expect-error a row is an object, not its id
  ctrl.set(cells.remove, { lens: 'a' }, 1);
  // @ts-expect-error
  ctrl.set(cells.remove, { lens: 'a' }, '1');
  // @ts-expect-error remove and push never run an updater
  ctrl.set(cells.remove, { lens: 'a' }, () => [{ id: 1 }]);
  // @ts-expect-error
  ctrl.set(cells.push, { lens: 'a' }, () => [{ id: 1 }]);
  const untyped = new Collection([Todo as EntityInterface]);
  ctrl.set(untyped.remove, {}, ['1', '2']);
  // @ts-expect-error move needs an Entity
  ctrl.set(cells.move, { lens: 'a' }, [{ id: 1 }, { id: 2 }]);
}

// push takes process() from its list, so that response type says nothing about push's own
export async function pushFromTypedPage() {
  const page = new RestEndpoint({
    path: '/todos',
    schema: { todos: new Collection([Todo]), cursor: '' },
    process(value: any): { todos: Partial<Todo>[]; cursor: string } {
      return value;
    },
  });
  const many = await ctrl.fetch(page.push, [{ title: 'a' }]);
  const bulkPush = page.push.extend({ body: [] as Partial<Todo>[] });
  const bulk = await ctrl.fetch(bulkPush, [{ title: 'a' }]);
  expectType<Todo[]>()(bulk, true);
  expectType<Todo[]>()(many, true);
}

export async function customMerges() {
  // like addWith, moveWith resolves what the Collection does, also inside other schemas
  const todos = new Collection([Todo]);
  const moveMany = new RestEndpoint({
    path: '/todos/batch',
    method: 'PATCH',
    body: [] as Partial<Todo>[],
    schema: { moved: todos.moveWith(unshift) },
  });
  const { moved } = await ctrl.fetch(moveMany, [{ id: 1, userId: 2 }]);
  expectType<Todo[]>()(moved, true);
  // the docs' subclass that changes where moved items go
  class PrependMoved<
    S extends any[] | PolymorphicInterface = any,
    Args extends any[] = any[],
    Parent = any,
  > extends Collection<S, Args, Parent> {
    constructor(value: S, options?: CollectionOptions<Args, Parent>) {
      super(value, options);
      this.move = this.moveWith(unshift) as this['move'];
    }
  }
  new PrependMoved([Todo]);
  // Values Collections resolve items by key
  const values = new Collection(new schema.Values(Todo));
  expectType<typeof values>()(values.moveWith(Object.assign), true);
  const valuesByUser = new Collection(new schema.Values(Todo), {
    argsKey: ({ userId }: { userId: string }) => ({ userId }),
  });
  expectType<typeof valuesByUser>()(valuesByUser.moveWith(Object.assign), true);
  // addWith also adds pages, whose endpoints have no body and resolve a list
  const nextPage = TodoResource.getList.extend({
    schema: TodoResource.getList.schema.addWith(unshift),
  });
  const page = await ctrl.fetch(nextPage, { userId: 1 });
  expectType<Todo[]>()(page, true);
}

export async function unionKeepsNonAdderResult(pickPush: boolean) {
  const summary = new RestEndpoint({
    path: '/todos/summary',
    method: 'POST',
    body: [] as Partial<Todo>[],
    schema: { count: '' },
  });
  const result = await ctrl.fetch(
    pickPush ? TodoResource.getList.push : summary,
    [{ title: 'a' }],
  );
  expectType<Todo[] | { count: string }>()(result, true);
}

export async function unionKeepsSchemalessResult(pickPush: boolean) {
  const raw = new RestEndpoint({
    path: '/todos/raw',
    method: 'POST',
    body: [] as Partial<Todo>[],
    process(value: any): { count: number } {
      return value;
    },
  });
  const result = await ctrl.fetch(pickPush ? TodoResource.getList.push : raw, [
    { title: 'a' },
  ]);
  expectType<Todo[] | { count: number }>()(result, true);
}

export function adderSchema() {
  const push = TodoResource.getList.schema.push;
  expectType<Todo>()({} as Denormalize<typeof push>, true);
  expectType<Todo | undefined>()({} as DenormalizeNullable<typeof push>, true);
  expectType<string>()({} as Normalize<typeof push>, true);
  ctrl.set(push, { userId: 1 }, { id: 5, title: 'a' });
  ctrl.set(push, { userId: 1 }, [
    { id: 5, title: 'a' },
    { id: 6, title: 'b' },
  ]);
  // @ts-expect-error not a Todo field
  ctrl.set(push, { userId: 1 }, [{ id: 5, titel: 'a' }]);
  // @ts-expect-error not a Todo
  ctrl.set(push, { userId: 1 }, 5);
  // unshift shares push's type, so the checks above cover it
  expectType<typeof push>()(TodoResource.getList.schema.unshift, true);
  // @ts-expect-error not a Todo field
  ctrl.set(push, { userId: 1 }, { id: 5, titel: 'a' });
  // adders have no previous value, so an updater function would never run
  // @ts-expect-error
  ctrl.set(push, { userId: 1 }, (prev: any) => prev);
  const { remove } = TodoResource.getList.schema;
  ctrl.set(remove, { userId: 1 }, { id: 5 });
  ctrl.set(remove, { userId: 1 }, [{ id: 5 }, { id: 6 }]);
  // @ts-expect-error not a Todo field
  ctrl.set(remove, { userId: 1 }, [{ idd: 5 }]);
  // @ts-expect-error an updater function would never run
  ctrl.set(remove, { userId: 1 }, (prev: any) => prev);
  // move takes the args of getList.move, which identify the item instead of a list
  const { move } = TodoResource.getList.schema;
  ctrl.set(move, { id: 5 }, { id: 5, userId: 2 });
  ctrl.set(move, { id: 5 }, [{ id: 5, userId: 2 }]);
  ctrl.set(move, {}, { id: 5, userId: 2 });
  // @ts-expect-error not a Todo field
  ctrl.set(move, { id: 5 }, { id: 5, user: 2 });
  // a Collection made directly has adders too
  ctrl.set(new Collection([Todo]).push, { id: 5, title: 'a' });
  // Values Collections have no push or unshift
  const values = new Collection(new schema.Values(Todo));
  expectType<never>()(values.push, true);
  expectType<never>()(values.unshift, true);
  // but do have remove and move
  expectType<typeof Todo>()(values.remove, true);
  expectType<typeof Todo>()(values.move, true);
}

export function wrapsFetch() {
  // generic helpers that forward to fetch keep compiling
  function forward<E extends EndpointInterface>(
    endpoint: E,
    ...args: Parameters<E>
  ) {
    return ctrl.fetch(endpoint, ...args);
  }
  forward(TodoResource.get, { id: 5 });
  const { fetch } = ctrl;
  return fetch(TodoResource.getList.push, [{ title: 'a' }]);
}

// subclasses that declare fetch with its previous signature keep compiling
export class LoggingController extends Controller {
  fetch = <
    E extends EndpointInterface & { update?: EndpointUpdateFunction<E> },
  >(
    endpoint: E,
    ...args: readonly [...Parameters<E>]
  ): E['schema'] extends undefined | null ? ReturnType<E>
  : Promise<Denormalize<E['schema']>> => {
    return endpoint(...args) as any;
  };
}

export async function untypedResults() {
  // with an `as any` cast, the overloads must not change what an endpoint resolves
  const get = await ctrl.fetch(TodoResource.get, { id: 5 } as any);
  expectType<Todo>()(get, true);
  const list = await ctrl.fetch(TodoResource.getList, {} as any);
  expectType<Todo[]>()(list, true);
}

export async function otherEndpoints() {
  // any endpoint whose schema adds to a list gets the list result, not just RestEndpoint
  const addMany = new Endpoint(
    (todos: Partial<Todo>[]) => Promise.resolve(todos),
    { schema: TodoResource.getList.schema.push, sideEffect: true },
  );
  const added = await ctrl.fetch(addMany, [{ title: 'a' }]);
  expectType<Todo[]>()(added, true);
  const anyEndpoint: any = addMany;
  const untyped = await ctrl.fetch(anyEndpoint, 1, [2]);
  expectType<any>()(untyped, true);
}
