import type { schema, Collection } from './index.js';
import type {
  EntityInterface,
  SchemaSimple,
  Schema,
  PolymorphicInterface,
  IDenormalizeDelegate,
  INormalizeDelegate,
} from './interface.js';
import type {
  EntityMap,
  DenormalizeNullable,
  NormalizeNullable,
} from './normal.js';
import { CollectionOptions } from './schemas/Collection.js';
import { default as Invalidate } from './schemas/Invalidate.js';

export { EntityMap, Invalidate };

export { EntityInterface } from './interface.js';

/** Schema when changing an Array Collection's items (push, unshift, remove, move)
 * Denormalizes one item for a single input, or a list for a list input.
 */
export interface CollectionArrayAdder<
  S extends PolymorphicInterface,
  Args extends any[] = any[],
  Parent = any,
  Normalized = string,
> extends Omit<
  CollectionInterface<S, Args, Parent>,
  'normalize' | 'denormalize' | '_denormalizeNullable' | '_normalizeNullable'
> {
  normalize(
    input: any,
    parent: Parent,
    key: string,
    delegate: INormalizeDelegate,
    parentEntity?: any,
  ): Normalized;
  // results come from the Collection's denormalize, since S['schema'] of a polymorphic Collection is its entity map
  /** A list input denormalizes to a list, like the Collection's */
  denormalize(
    input: readonly any[],
    delegate: IDenormalizeDelegate,
  ): ReturnType<S['denormalize']>;
  // last overload is what Denormalize<> reads
  denormalize(
    input: any,
    delegate: IDenormalizeDelegate,
  ): ReturnType<S['denormalize']>[number];

  // infer keeps casts between Collection types comparable on TS 4-5 (DenormalizeNullable<S['schema']> doesn't);
  // an entity map (polymorphic) yields one of its entities, like schema.Array
  _denormalizeNullable(): S extends { schema: infer T } ?
    T extends EntityMap<infer U> ?
      U | undefined
    : DenormalizeNullable<T>
  : never;
  _normalizeNullable(): NormalizeNullable<S['schema']>;
  // this is not an actual member, but tells Controller.fetch() that a list body resolves a list
  _denormalizeList(): ReturnType<S['denormalize']>;
}

/** CollectionArrayAdder for Array Collections; NotArray for Values Collections */
type ArrayAdder<
  S extends PolymorphicInterface,
  Args extends any[],
  Parent,
  NotArray = never,
  Normalized = string,
  Member = unknown,
> =
  S extends { denormalize(...args: any): any[]; schema: Member } ?
    CollectionArrayAdder<S, Args, Parent, Normalized>
  : NotArray;

/** Schema when assigning to a Values Collection
 * Conceptually only returns a single item
 */
export type CollectionValuesAdder<S extends PolymorphicInterface> =
  S extends (
    {
      denormalize(...args: any): Record<string, unknown>;
      schema: infer T;
    }
  ) ?
    T
  : never;

/** Members whose rows have an identity, so move can find them in a list */
type EntityMember = EntityInterface | EntityMap | schema.UnionInstance;

/** Schema to remove/move (by value) from a Collection(Array|Values)
 * Array Collections of Member resolve one item or a list, like push; others conceptually only return a single item
 */
export type CollectionArrayOrValuesAdder<
  S extends PolymorphicInterface,
  Args extends any[] = any[],
  Parent = any,
  Member = EntityMember,
> = ArrayAdder<
  S,
  Args,
  Parent,
  S['schema'],
  ReturnType<S['normalize']>,
  Member
>;

export interface CollectionInterface<
  S extends PolymorphicInterface = any,
  Args extends any[] = any[],
  Parent = any,
> {
  /** Constructs a custom creation schema for this collection
   *
   * @see https://dataclient.io/rest/api/Collection#addWith
   */
  addWith<P extends any[] = Args>(
    merge: (existing: any, incoming: any) => any,
    createCollectionFilter?: (
      ...args: P
    ) => (collectionKey: Record<string, string>) => boolean,
  ): Collection<S, P>;

  /** Constructs a custom move schema for this collection
   *
   * @see https://dataclient.io/rest/api/Collection#moveWith
   */
  moveWith<P extends any[] = Args>(
    merge: (existing: any, incoming: any) => any,
  ): Collection<S, P>;

  readonly cacheWith: object;

  readonly schema: S;
  readonly key: string;

  /**
   * A unique identifier for each Collection
   *
   * Calls nestKey when nested in an Entity and available; otherwise calls
   * argsKey. The resulting object is serialized for the pk string.
   *
   * @param [parent] When normalizing, the object which included the entity
   * @param [key] When normalizing, the key where this entity was found
   * @param [args] ...args sent to Endpoint
   * @param [parentEntity] Entity class containing this Collection when nested
   * @see https://dataclient.io/docs/api/Collection#pk
   */
  pk(
    value: any,
    parent: any,
    key: string,
    args: any[],
    parentEntity?: any,
  ): string;
  normalize(
    input: any,
    parent: Parent,
    key: string,
    delegate: INormalizeDelegate,
    parentEntity?: any,
  ): string;

  /** Creates new instance copying over defined values of arguments
   *
   * @see https://dataclient.io/docs/api/Collection#merge
   */
  merge(existing: any, incoming: any): any;

  /** Determines the order of incoming Collection vs Collection already in store
   *
   * @see https://dataclient.io/docs/api/Collection#shouldReorder
   * @returns true if incoming Collection should be first argument of merge()
   */
  shouldReorder(
    existingMeta: {
      date: number;
      fetchedAt: number;
    },
    incomingMeta: {
      date: number;
      fetchedAt: number;
    },
    existing: any,
    incoming: any,
  ): boolean;

  /** Run when an existing Collection is found in the store
   *
   * @see https://dataclient.io/docs/api/Collection#mergeWithStore
   */
  mergeWithStore(
    existingMeta: {
      date: number;
      fetchedAt: number;
    },
    incomingMeta: {
      date: number;
      fetchedAt: number;
    },
    existing: any,
    incoming: any,
  ): any;

  mergeMetaWithStore(
    existingMeta: {
      expiresAt: number;
      date: number;
      fetchedAt: number;
    },
    incomingMeta: {
      expiresAt: number;
      date: number;
      fetchedAt: number;
    },
    existing: any,
    incoming: any,
  ): {
    expiresAt: number;
    date: number;
    fetchedAt: number;
  };

  /** Builds a key access the Collection without endpoint results
   *
   * @see https://dataclient.io/rest/api/Collection#queryKey
   */
  queryKey(args: Args, unvisit: unknown, delegate: unknown): any;

  createIfValid: (value: any) => any | undefined;
  denormalize(
    input: any,
    delegate: IDenormalizeDelegate,
  ): ReturnType<S['denormalize']>;

  _denormalizeNullable(): ReturnType<S['_denormalizeNullable']>;
  _normalizeNullable(): ReturnType<S['_normalizeNullable']>;

  /** Schema to place at the *end* of this Collection
   * @see https://dataclient.io/rest/api/Collection#push
   */
  push: ArrayAdder<S, Args, Parent>;

  /** Schema to place at the *beginning* of this Collection
   * @see https://dataclient.io/rest/api/Collection#unshift
   */
  unshift: ArrayAdder<S, Args, Parent>;

  /** Schema to merge with a Values Collection
   * @see https://dataclient.io/rest/api/Collection#assign
   */
  assign: CollectionValuesAdder<S>;

  /** Schema to remove (by value) from a Collection(Array|Values)
   * @see https://dataclient.io/rest/api/Collection#remove
   */
  remove: CollectionArrayOrValuesAdder<
    S,
    Args,
    Parent,
    EntityMember | schema.Scalar
  >;

  /** Schema to move items between Collections (remove from old, add to new)
   *
   * Its args identify the item, like getList.move's, instead of the Collection
   * @see https://dataclient.io/rest/api/Collection#move
   */
  move: CollectionArrayOrValuesAdder<S, DefaultArgs, Parent>;
}
export type CollectionFromSchema<
  S extends any[] | PolymorphicInterface = any,
  Args extends any[] = DefaultArgs,
  Parent = any,
> = CollectionInterface<
  S extends any[] ? schema.Array<S[number]> : S,
  Args,
  Parent
>;

export interface CollectionConstructor {
  /**
   * Entities but for Arrays instead of classes
   * @see https://dataclient.io/rest/api/Collection
   */
  new <
    S extends SchemaSimple[] | PolymorphicInterface = any,
    Args extends any[] = DefaultArgs,
    Parent = any,
  >(
    schema: S,
    options?: CollectionOptions<Args, Parent>,
  ): CollectionFromSchema<S, Args, Parent>;
  readonly prototype: CollectionInterface;
}

export type StrategyFunction<T> = (value: any, parent: any, key: string) => T;
export type SchemaFunction<K = string, Args = any> = (
  value: Args,
  parent: any,
  key: string,
) => K;
export type SchemaAttribute<K = string, Args = any> =
  K | SchemaFunction<K, Args>;
export type MergeFunction = (entityA: any, entityB: any) => any;
export type SchemaAttributeFunction<S extends Schema> = (
  value: any,
  parent: any,
  key: string,
) => S;
export type UnionResult<Choices extends EntityMap> = {
  id: string;
  schema: keyof Choices;
};
export type DefaultArgs =
  | []
  | [urlParams: Record<string, any>]
  | [urlParams: Record<string, any>, body: any];
