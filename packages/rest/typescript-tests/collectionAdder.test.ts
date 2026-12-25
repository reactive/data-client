// Type-level regression tests for adding to a Collection (push, unshift, resource().create):
// a list body resolves a list, a single body resolves one item.
// Each @ts-expect-error line must keep erroring; plain lines must keep compiling.
import {
  Controller,
  type EndpointInterface,
  type EndpointUpdateFunction,
} from '@data-client/core';

import {
  Collection,
  Endpoint,
  Entity,
  RestEndpoint,
  resource,
  schema,
  type Denormalize,
  type DenormalizeNullable,
  type GetEndpoint,
  type Normalize,
  type RestInstance,
  type Schema,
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
  expectType<Todo | Group>()(
    {} as Denormalize<typeof members.schema.push>,
    true,
  );
  expectType<Todo | Group | undefined>()(
    {} as DenormalizeNullable<typeof members.schema.push>,
    true,
  );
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
  // a Collection made directly has adders too
  ctrl.set(new Collection([Todo]).push, { id: 5, title: 'a' });
  // Values Collections have no push or unshift
  const values = new Collection(new schema.Values(Todo));
  expectType<never>()(values.push, true);
  expectType<never>()(values.unshift, true);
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

// lists inside a response object, next to defaults that are not schemas
export async function wrappedList() {
  const wrapped = {
    data: new Collection([Todo]),
    count: 0,
    hasMore: false,
    next: null,
  };
  const getList = TodoResource.getList.extend({ schema: wrapped });
  const added = await ctrl.fetch(getList.push, { userId: 1 }, { title: 'a' });
  expectType<Todo>()(added, true);
  const addedMany = await ctrl.fetch(getList.unshift, [{ title: 'a' }]);
  expectType<Todo[]>()(addedMany, true);

  const getWrapped = new RestEndpoint({ path: '/todos', schema: wrapped });
  getWrapped.push({ title: 'a' });
  getWrapped.remove({ id: 5 });
  getWrapped.move({ id: 5 });
  // @ts-expect-error not a Todo field
  getWrapped.push({ titel: 'a' });

  const getNested = new RestEndpoint({
    path: '/todos',
    schema: { result: wrapped, status: 200 },
  });
  expectType<typeof wrapped.data.push>()(getNested.push.schema, true);

  const getObject = new RestEndpoint({
    path: '/todos',
    schema: new schema.Object(wrapped),
  });
  expectType<typeof wrapped.data.push>()(getObject.push.schema, true);

  interface Wrapped {
    data: typeof wrapped.data;
    count: number;
  }
  const getInterface = new RestEndpoint({
    path: '/todos',
    schema: new schema.Object<Wrapped>(wrapped),
  });
  expectType<typeof wrapped.data.push>()(getInterface.push.schema, true);

  const getById = new RestEndpoint({
    path: '/todos',
    schema: { byId: new Collection(new schema.Values(Todo)), count: 0 },
  });
  getById.assign({ 5: { title: 'a' } });
}

type Node = { depth: number; parent: Node | null };

// members with no list never hide the list beside them
export function wrappedListMetadata() {
  const data = new Collection([Todo]);
  const page: { count?: number } = {};
  const optional = new RestEndpoint({ path: '/todos', schema: { data, page } });
  expectType<typeof data.push>()(optional.push.schema, true);
  // @ts-expect-error not a Todo field
  optional.push({ titel: 'a' });

  const node: Node = { depth: 0, parent: null };
  const recursive = new RestEndpoint({
    path: '/todos',
    schema: { result: { data, node }, node },
  });
  expectType<typeof data.push>()(recursive.push.schema, true);

  type User = { name: string; team: Team };
  type Team = { size: number; owner: User | null };
  const cycle = new RestEndpoint({
    path: '/todos',
    schema: { data, user: {} as User },
  });
  expectType<typeof data.push>()(cycle.push.schema, true);

  // every model references every other, so following each path would never finish
  type Key =
    | 'a'
    | 'b'
    | 'c'
    | 'd'
    | 'e'
    | 'f'
    | 'g'
    | 'h'
    | 'i'
    | 'j'
    | 'k'
    | 'l'
    | 'm'
    | 'n'
    | 'o'
    | 'p';
  type Models = {
    [K in Key]: { [Ref in Key]: Models[Ref] | null } & { key: K; age: number };
  };
  const graph = new RestEndpoint({
    path: '/todos',
    schema: { model: {} as Models['a'], data },
  });
  expectType<typeof data.push>()(graph.push.schema, true);

  const untyped = new RestEndpoint({
    path: '/todos',
    schema: {
      data,
      extra: {} as any,
      meta: {} as Record<string, any>,
      values: new schema.Values(Todo) as schema.Values,
    },
  });
  expectType<typeof data.push>()(untyped.push.schema, true);

  type Page = { result: { result: null; data: typeof data } | null };
  const sameKeys = new RestEndpoint({ path: '/todos', schema: {} as Page });
  expectType<typeof data.push>()(sameKeys.push.schema, true);

  const deepest = new RestEndpoint({
    path: '/todos',
    schema: { a: { b: { c: { d: { e: { f: { g: { data } } } } } } } },
  });
  expectType<typeof data.push>()(deepest.push.schema, true);

  const optionalList = new RestEndpoint({
    path: '/todos',
    schema: { data } as { data?: typeof data; count?: number },
  });
  expectType<typeof data.push>()(optionalList.push.schema, true);

  const noList = new RestEndpoint({
    path: '/todos/first',
    schema: { first: Todo, page, node, payload: null as unknown },
  });
  expectType<never>()(noList.push.schema, true);

  const listMap = new RestEndpoint({
    path: '/todos',
    schema: { lists: {} as Record<string, typeof data>, count: 0 },
  });
  expectType<typeof data.push>()(listMap.push.schema, true);

  // not mistaken for a function
  const bindKey = new RestEndpoint({
    path: '/todos',
    schema: { page: { data, bind: '' }, count: 0 },
  });
  expectType<typeof data.push>()(bindKey.push.schema, true);

  class Board extends Entity {
    id = '';
    todos: Todo[] = [];
    static schema = { todos: data };
  }
  const entityList = new RestEndpoint({
    path: '/boards/first',
    schema: { first: Board, all: [Board] },
  });
  expectType<never>()(entityList.push.schema, true);

  const emptyMember = new RestEndpoint({
    path: '/todos/first',
    schema: { a: { b: { c: { d: { e: { f: { g: { h: {} as {} } } } } } } } },
  });
  expectType<never>()(emptyMember.push.schema, true);
}

// helpers exported from a package keep the wrapped schema's type
export function wrapsSchema<S extends Schema>(data: S) {
  const getList = new RestEndpoint({
    path: '/todos',
    schema: { data, count: 0, meta: { page: 0 } },
  });
  return { getList, push: getList.push };
}
export function wrapsSchemaResult() {
  const data = new Collection([Todo]);
  const { push } = wrapsSchema(data);
  expectType<typeof data.push>()(push.schema, true);
}

// push accepts either item, though it adds to the first list
export function severalLists() {
  const data = new Collection([Todo]);
  const groups = new Collection([Group]);
  const getAll = new RestEndpoint({
    path: '/all',
    schema: { data, meta: { groups, total: 0 } },
  });
  expectType<typeof data.push | typeof groups.push>()(getAll.push.schema, true);

  const getOptional = new RestEndpoint({
    path: '/all',
    schema: { data, groups } as { data?: typeof data; groups: typeof groups },
  });
  expectType<typeof data.push | typeof groups.push>()(
    getOptional.push.schema,
    true,
  );

  const show = groups.key === '' && data;
  const getConditional = new RestEndpoint({
    path: '/all',
    schema: { data: show, groups, count: 0 },
  });
  expectType<typeof data.push | typeof groups.push>()(
    getConditional.push.schema,
    true,
  );

  interface Page {
    data: typeof data;
    count: number;
  }
  const page: Page = { data, count: 0 };
  const getInterface = new RestEndpoint({
    path: '/all',
    schema: { page, groups, count: 0 },
  });
  expectType<typeof data.push | typeof groups.push>()(
    getInterface.push.schema,
    true,
  );

  // only byId supports assign
  const byId = new Collection(new schema.Values(Todo));
  const getMixed = new RestEndpoint({
    path: '/all',
    schema: { byId, meta: { groups, total: 0 } },
  });
  expectType<typeof byId>()(getMixed.assign.schema, true);
}

// any endpoint may have a list
export function broadEndpoints(
  anyGet: GetEndpoint,
  anyMembers: RestInstance<any, Record<string, any>>,
  anySchema: RestInstance<any, Schema | undefined>,
) {
  anyGet.push({ title: 'a' });
  anyMembers.push({ title: 'a' });
  anySchema.push({ title: 'a' });
  const untyped = new RestEndpoint({
    path: '/todos',
    schema: { first: Todo, node: {} as Node, extra: {} as any },
  });
  untyped.push({ title: 'a' });
}

export function wrappedListOptimistic() {
  const getList = TodoResource.getList.extend({
    schema: { data: new Collection([Todo]), count: 0 },
  });
  getList.unshift.extend({
    searchParams: undefined,
    body: {} as { title: string },
    getOptimisticResponse(snap, body) {
      return body;
    },
  });
  getList.push.extend({
    getOptimisticResponse() {
      return { id: 5, title: 'a' };
    },
  });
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
