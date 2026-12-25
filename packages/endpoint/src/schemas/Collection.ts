import ArraySchema from './Array.js';
import { consistentSerialize } from './consistentSerialize.js';
import { pkOf } from './utils.js';
import Values from './Values.js';
import {
  IDenormalizeDelegate,
  INormalizeDelegate,
  PolymorphicInterface,
  IQueryDelegate,
  Mergeable,
} from '../interface.js';
import type { Values as ValuesType, Array as ArrayType } from '../schema.js';
import type { DefaultArgs } from '../schemaTypes.js';

const pushMerge = (existing: any, incoming: any) => {
  return [...existing, ...incoming];
};
/** Collection merge that places incoming items at the start.
 *
 * @see https://dataclient.io/rest/api/Collection#moveWith
 */
export const unshift = (existing: any, incoming: any) => {
  return [...incoming, ...existing];
};
const valuesMerge = (existing: any, incoming: any) => {
  return { ...existing, ...incoming };
};
type NormalizedRef = { id: string; schema: string } | string;

const isShallowEqual = (a: NormalizedRef, b: NormalizedRef): boolean => {
  // TODO: make this extensible in the child's schema
  // arrays keep null members, and typeof null is 'object'
  if (typeof a === 'object' && typeof b === 'object' && a && b) {
    // nested-object members like `{ todo: '5' }` have no id, so they never match
    return a.id !== undefined && a.id === b.id && a.schema === b.schema;
  }
  return a === b;
};

const removeMerge = (list: NormalizedRef[], toRemove: NormalizedRef[]) =>
  list.filter(item => !toRemove.some(ref => isShallowEqual(item, ref)));

// isShallowEqual() compares string refs with ===, which native includes() does faster
const hasRef = (list: NormalizedRef[], ref: NormalizedRef) =>
  typeof ref === 'object' && ref ?
    list.some(item => isShallowEqual(ref, item))
  : list.includes(ref);

const valuesRemoveMerge = (
  existing: Record<string, NormalizedRef>,
  incoming: Record<string, NormalizedRef>,
) => {
  const incomingValues = Object.values(incoming);
  const result: Record<string, NormalizedRef> = {};
  for (const [key, value] of Object.entries(existing)) {
    if (!incomingValues.some(iv => isShallowEqual(value, iv))) {
      result[key] = value;
    }
  }
  return result;
};

const createArray = (value: any) => [...value];
const createValue = (value: any) => ({ ...value });

/**
 * Entities but for Arrays instead of classes
 * @see https://dataclient.io/rest/api/Collection
 */
export default class CollectionSchema<
  S extends PolymorphicInterface = any,
  Args extends any[] = DefaultArgs,
  Parent = any,
> implements Mergeable {
  declare protected nestKey?: (parent: any, key: string) => Record<string, any>;

  declare protected argsKey: (...args: any) => Record<string, any>;

  declare readonly schema: S;

  declare readonly key: string;

  declare push: S extends ArrayType<any> ? CollectionSchema<S, Args, Parent>
  : undefined;

  declare unshift: S extends ArrayType<any> ? CollectionSchema<S, Args, Parent>
  : undefined;

  declare assign: S extends ValuesType<any> ? CollectionSchema<S, Args, Parent>
  : undefined;

  declare remove: CollectionSchema<S, Args, Parent>;

  declare move: CollectionSchema<S, Args, Parent>;

  addWith<P extends any[] = Args>(
    merge: (existing: any, incoming: any) => any,
    createCollectionFilter?: (
      ...args: P
    ) => (collectionKey: Record<string, string>) => boolean,
  ): CollectionSchema<S, P> {
    return CreateAdder(this, merge, createCollectionFilter);
  }

  moveWith<P extends any[] = Args>(
    merge: (existing: any, incoming: any) => any,
  ): CollectionSchema<S, P> {
    const rMerge =
      this.schema instanceof ArraySchema ? removeMerge : valuesRemoveMerge;
    return CreateMover(this, merge, rMerge);
  }

  // this adds to any list *in store* that has same members as the urlParams
  // so fetch(create, { userId: 'bob', completed: true }, data)
  // would possibly add to {}, {userId: 'bob'}, {completed: true}, {userId: 'bob', completed: true } - but only those already in the store
  // it ignores keys that start with sort as those are presumed to not filter results
  protected createCollectionFilter(...args: Args) {
    return (collectionKey: Record<string, string>) =>
      Object.entries(collectionKey).every(
        ([key, value]) =>
          this.nonFilterArgumentKeys(key) ||
          // strings are canonical form. See pk() above for value transformation
          `${args[0]?.[key]}` === value ||
          `${args[1]?.[key]}` === value,
      );
  }

  protected nonFilterArgumentKeys(key: string) {
    return key.startsWith('order');
  }

  constructor(schema: S, options?: CollectionOptions<Args, Parent>) {
    this.schema =
      Array.isArray(schema) ? (new ArraySchema(schema[0]) as any) : schema;
    this.argsKey = options?.argsKey ?? (params => ({ ...params }));
    if (options?.nestKey) {
      this.nestKey = options.nestKey;
    }
    this.key = keyFromSchema(this.schema);
    if ((options as any)?.nonFilterArgumentKeys) {
      const { nonFilterArgumentKeys } = options as {
        nonFilterArgumentKeys: ((key: string) => boolean) | string[] | RegExp;
      };
      if (typeof nonFilterArgumentKeys === 'function') {
        this.nonFilterArgumentKeys = nonFilterArgumentKeys;
      } else if (nonFilterArgumentKeys instanceof RegExp) {
        this.nonFilterArgumentKeys = key => nonFilterArgumentKeys.test(key);
      } else {
        this.nonFilterArgumentKeys = key => nonFilterArgumentKeys.includes(key);
      }
    } else if ((options as any)?.createCollectionFilter)
      // TODO(breaking): rename to filterCollections
      this.createCollectionFilter = (
        options as any as {
          createCollectionFilter: (
            ...args: Args
          ) => (collectionKey: Record<string, string>) => boolean;
        }
      ).createCollectionFilter.bind(this) as any;

    // >>>>>>>>>>>>>>CREATION<<<<<<<<<<<<<<
    if (this.schema instanceof ArraySchema) {
      this.createIfValid = createArray;
      this.push = CreateAdder(this, pushMerge);
      this.unshift = CreateAdder(this, unshift);
      this.remove = CreateRemover(this, removeMerge);
      this.move = CreateMover(this, pushMerge, removeMerge);
    } else if (schema instanceof Values) {
      this.createIfValid = createValue;
      this.assign = CreateAdder(this, valuesMerge);
      this.remove = CreateRemover(this, valuesRemoveMerge);
      this.move = CreateMover(this, valuesMerge, valuesRemoveMerge);
    }
  }

  get cacheWith(): object {
    return this.schema.schema;
  }

  toString() {
    return this.key;
  }

  toJSON() {
    return {
      key: this.key,
      schema: this.schema.schema,
    };
  }

  pk(
    value: any,
    parent: any,
    key: string,
    args: readonly any[],
    parentEntity?: any,
  ) {
    const obj =
      parentEntity && this.nestKey ?
        this.nestKey(parent, key)
      : this.argsKey(...args);
    for (const key in obj) {
      if (['number', 'boolean'].includes(typeof obj[key]))
        obj[key] = `${obj[key]}`;
    }
    return consistentSerialize(obj);
  }

  // >>>>>>>>>>>>>>NORMALIZE<<<<<<<<<<<<<<

  normalize(
    input: any,
    parent: Parent,
    key: string,
    delegate: INormalizeDelegate,
    parentEntity?: any,
  ): string {
    const args = delegate.args;
    const normalizedValue = this.schema.normalize(input, parent, key, delegate);
    const id = this.pk(normalizedValue, parent, key, args, parentEntity);

    delegate.mergeEntity(this, id, normalizedValue);
    return id;
  }

  // always replace
  merge(existing: any, incoming: any) {
    return incoming;
  }

  shouldReorder(
    existingMeta: { date: number; fetchedAt: number },
    incomingMeta: { date: number; fetchedAt: number },
    existing: any,
    incoming: any,
  ) {
    return incomingMeta.fetchedAt < existingMeta.fetchedAt;
  }

  mergeWithStore(
    existingMeta: {
      date: number;
      fetchedAt: number;
    },
    incomingMeta: { date: number; fetchedAt: number },
    existing: any,
    incoming: any,
  ) {
    return this.shouldReorder(existingMeta, incomingMeta, existing, incoming) ?
        this.merge(incoming, existing)
      : this.merge(existing, incoming);
  }

  mergeMetaWithStore(
    existingMeta: {
      fetchedAt: number;
      date: number;
      expiresAt: number;
    },
    incomingMeta: { fetchedAt: number; date: number; expiresAt: number },
    existing: any,
    incoming: any,
  ) {
    return this.shouldReorder(existingMeta, incomingMeta, existing, incoming) ?
        existingMeta
      : incomingMeta;
  }

  // >>>>>>>>>>>>>>DENORMALIZE<<<<<<<<<<<<<<

  queryKey(args: Args, unvisit: unknown, delegate: IQueryDelegate): any {
    const pk = this.pk(undefined, undefined, '', args);
    // ensure this actually has entity or we shouldn't try to use it in our query
    if (delegate.getEntity(this.key, pk)) return pk;
  }

  declare createIfValid: (value: any) => any | undefined;

  denormalize(
    input: any,
    delegate: IDenormalizeDelegate,
  ): ReturnType<S['denormalize']>;

  denormalize(input: any, delegate: IDenormalizeDelegate): unknown {
    return this.schema.denormalize(input, delegate);
  }
}

export type CollectionOptions<
  Args extends any[] = DefaultArgs,
  Parent = any,
> = {
  /** Defines lookups for Collections nested in other schemas.
   *
   * @see https://dataclient.io/rest/api/Collection#nestKey
   */
  nestKey?: (parent: Parent, key: string) => Record<string, any>;
  /** Defines lookups top-level Collections using ...args.
   *
   * @see https://dataclient.io/rest/api/Collection#argsKey
   */
  argsKey?: (...args: Args) => Record<string, any>;
} & (
  | {
      /** Sets a default createCollectionFilter for addWith(), push, unshift, and assign.
       *
       * @see https://dataclient.io/rest/api/Collection#createcollectionfilter
       */
      createCollectionFilter?: (
        ...args: Args
      ) => (collectionKey: Record<string, string>) => boolean;
    }
  | {
      /** Test to determine which arg keys should **not** be used for filtering results.
       *
       * @see https://dataclient.io/rest/api/Collection#nonfilterargumentkeys
       */
      nonFilterArgumentKeys?: ((key: string) => boolean) | string[] | RegExp;
    }
);

function derivedProperties(
  collection: CollectionSchema<any, any>,
  merge: (existing: any, incoming: any) => any,
  normalizeFn: (...args: any) => any,
): PropertyDescriptorMap {
  const properties: PropertyDescriptorMap = {
    merge: { value: merge },
    normalize: { value: normalizeFn },
    queryKey: { value: queryKeyCreate },
  };
  if (collection.schema instanceof ArraySchema) {
    properties.createIfValid = { value: createIfValid };
    properties.denormalize = { value: denormalize };
    // Values keep Collection's swap: for an older assign, the newer stored value wins a key conflict
    properties.mergeWithStore = { value: addWithStore };
  }
  return properties;
}

/** Adds to the stored list even when it is newer than this response.
 *
 * The newer list already places any ref it has, so only the others are added.
 */
function addWithStore(
  this: CollectionSchema<any, any>,
  existingMeta: { date: number; fetchedAt: number },
  incomingMeta: { date: number; fetchedAt: number },
  existing: any,
  incoming: any[],
) {
  if (this.shouldReorder(existingMeta, incomingMeta, existing, incoming))
    incoming = incoming.filter(ref => !hasRef(existing, ref));
  return this.merge(existing, incoming);
}

/** Removal always applies to the stored list, however new it is */
function removeWithStore(
  this: CollectionSchema<any, any>,
  _existingMeta: unknown,
  _incomingMeta: unknown,
  existing: any,
  incoming: any,
) {
  return this.merge(existing, incoming);
}

function CreateRemover(
  collection: CollectionSchema<any, any>,
  merge: (existing: any, incoming: any) => any,
) {
  const properties = derivedProperties(collection, merge, normalizeCreate);
  properties.mergeWithStore = { value: removeWithStore };
  return Object.create(collection, properties);
}

function CreateAdder<C extends CollectionSchema<any, any>, P extends any[]>(
  collection: C,
  merge: (existing: any, incoming: any) => any,
  createCollectionFilter?: (
    ...args: P
  ) => (collectionKey: Record<string, string>) => boolean,
) {
  const properties = derivedProperties(collection, merge, normalizeCreate);
  if (createCollectionFilter) {
    properties.createCollectionFilter = { value: createCollectionFilter };
  }
  return Object.create(collection, properties);
}

function queryKeyCreate() {}

function normalizeCreate(
  this: CollectionSchema<any, any>,
  input: any,
  parent: any,
  key: string,
  delegate: INormalizeDelegate,
  _parentEntity?: any,
): any {
  const args = delegate.args;
  const visit = delegate.visit;
  if (process.env.NODE_ENV !== 'production') {
    // means 'this is a creation endpoint' - so real PKs are not required
    // this is used by Entity.normalize() to determine whether to allow empty pks
    // visit instances are created on each normalize call so this will safely be reset
    visit.creating = true;
  }
  const isArray = this.schema instanceof ArraySchema;
  if (isArray && !Array.isArray(input)) input = [input];
  // before normalize, which revives the entity; remove drops the ref itself
  const deletedAt =
    isArray && this.merge !== removeMerge ?
      deletedIndexes(this.schema, input, parent, key, delegate)
    : [];
  const normalizedValue = this.schema.normalize(input, parent, key, delegate);
  // parent is args when not nested
  const filterCollections = (this.createCollectionFilter as any)(...args);
  // ArraySchema.normalize maps input 1:1, so normalizedValue[i] is input[i]'s ref
  const deletedRefs: NormalizedRef[] = deletedAt.map(i => normalizedValue[i]);
  // add to any collections that match this
  const targetCollection =
    deletedRefs.length ? CreateDropper(this, deletedRefs) : this;
  const entities = delegate.getEntities(this.key);
  let joined = false;
  if (entities)
    for (const collectionKey of entities.keys()) {
      if (!filterCollections(JSON.parse(collectionKey))) continue;
      if (process.env.NODE_ENV !== 'production') joined = true;
      delegate.mergeEntity(targetCollection, collectionKey, normalizedValue);
    }
  if (
    process.env.NODE_ENV !== 'production' &&
    !joined &&
    entities &&
    this.mergeWithStore !== removeWithStore
  )
    warnJoinedNone(this, entities.keys(), filterCollections, args, input);
  return normalizedValue as any;
}

/** Collections and args already warned about (development only) */
const warnedJoinedNone = /* @__PURE__ */ new Set<string>();

/** Explains a create that joined no stored list because of list args like `skip` and `limit`
 *
 * Counts only args that nothing in the create could match: the request lacks them, and
 * they are no field of the item. Any other mismatch means the item belongs elsewhere.
 * Warns once per set of args, as optimistic creates normalize again on every store change.
 */
function warnJoinedNone(
  collection: CollectionSchema<any, any>,
  collectionKeys: Iterable<string>,
  filterCollections: (collectionKey: Record<string, string>) => boolean,
  args: readonly any[],
  input: any,
) {
  // a custom filter decides by its own rules
  if (
    (collection as any).createCollectionFilter !==
    (CollectionSchema.prototype as any).createCollectionFilter
  )
    return;
  const items = Object.values(input).filter(item => item != null);
  if (!items.length) return;

  const { schema: members, isSingleSchema } = collection.schema;
  const memberSchemas: any[] =
    isSingleSchema ? [members] : Object.values(members);
  const withFields = [
    ...memberSchemas.map(schema => schema.defaults),
    ...items,
  ];
  const isIgnored = (key: string): boolean =>
    (collection as any).nonFilterArgumentKeys(key);
  const isKnown = (key: string) =>
    isIgnored(key) ||
    args[0]?.[key] !== undefined ||
    args[1]?.[key] !== undefined ||
    // `in`, as reading a getter can throw on the empty defaults
    withFields.some(fields => Object(fields) === fields && key in fields);

  const storedLists: Record<string, string>[] = Array.from(
    collectionKeys,
    collectionKey => JSON.parse(collectionKey),
  );
  const unknown = new Set<string>();
  for (const storedArgs of storedLists) {
    const listUnknown = Object.keys(storedArgs).filter(key => !isKnown(key));
    for (const key of listUnknown) delete storedArgs[key];
    // matches without its unknown args, so only they kept the item out
    if (filterCollections(storedArgs))
      for (const key of listUnknown) unknown.add(key);
  }
  if (!unknown.size) return;

  const quote = (keys: Iterable<string>) =>
    Array.from(keys, key => `'${key}'`).join(', ');
  const names = quote([...unknown].sort());
  const warningId = `${collection.key} ${names}`;
  if (warnedJoinedNone.has(warningId)) return;
  warnedJoinedNone.add(warningId);
  // the option replaces the current rule, so repeat the args it already ignores
  const nonFilterKeys = new Set([
    ...unknown,
    ...storedLists.flatMap(Object.keys).filter(isIgnored),
  ]);
  console.warn(
    `A created item was not added to any ${collection.key} list.
The stored lists were fetched with ${names}, which neither the create request nor the item has.

If these only limit or sort the list, add them to nonFilterArgumentKeys, like [${quote(nonFilterKeys)}]
If they choose which items the list holds, send them with the create, or refetch with controller.expireAll(getList)
https://dataclient.io/rest/api/Collection#nonFilterArgumentKeys

This warning will not show in production.`,
  );
}

/** Indexes of the incoming items whose entity was deleted.
 *
 * A deleted entity's ref stays in its collections, where denormalize skips it.
 * Re-creating that pk would show it twice, so its old ref is dropped first.
 */
function deletedIndexes(
  members: any,
  input: any[],
  parent: any,
  key: string,
  delegate: INormalizeDelegate,
): number[] {
  const indexes: number[] = [];
  // TODO(breaking): remove; @data-client/normalizr < 0.19 has no delegate.INVALID
  if (!delegate.INVALID) return indexes;
  for (let i = 0; i < input.length; i++) {
    const item = input[i];
    // an id passes through normalize, so it can't revive an entity. A Union ref
    // ({ id, schema }) is an object, but matches no member, so it is skipped below
    if (typeof item !== 'object' || item === null) continue;
    const schema = members.inferSchema(item, parent, key);
    // only entities have a pk; skip nested objects and unknown members
    if (typeof schema?.process !== 'function' || typeof schema.key !== 'string')
      continue;
    const pk = pkOf(schema, item, parent, key, delegate.args);
    if (delegate.getEntity(schema.key, pk) === delegate.INVALID)
      indexes.push(i);
  }
  return indexes;
}

/** Collection that merges like `collection`, but first drops `refs` from the stored list
 *
 * A ref drops only when the incoming list still has it: when the stored list is newer
 * and already has the ref, addWithStore() leaves it out of the incoming list instead,
 * so the item keeps its stored position.
 */
function CreateDropper(
  collection: CollectionSchema<any, any>,
  refs: NormalizedRef[],
) {
  return Object.create(collection, {
    merge: {
      // existing is an Immutable List when the store is ImmutableJS
      value: (existing: any, incoming: any) =>
        collection.merge(
          removeMerge(
            existing,
            refs.filter(ref => hasRef(incoming, ref)),
          ),
          incoming,
        ),
    },
  });
}

function CreateMover<C extends CollectionSchema<any, any>>(
  collection: C,
  addMerge: (existing: any, incoming: any) => any,
  removeMerge: (existing: any, incoming: any) => any,
) {
  const mover = Object.create(
    collection,
    derivedProperties(
      collection,
      addMerge,
      function (
        this: CollectionSchema<any, any>,
        input: any,
        parent: any,
        key: string,
        delegate: INormalizeDelegate,
        parentEntity?: any,
      ) {
        return normalizeMove.call(
          this,
          (this as any)._removeSchema,
          input,
          parent,
          key,
          delegate,
          parentEntity,
        );
      },
    ),
  );
  // Pre-create the remove schema once so normalizeMove avoids
  // per-call Object.create (which causes V8 hidden-class polymorphism).
  mover._removeSchema = Object.create(mover, {
    merge: { value: removeMerge },
    mergeWithStore: { value: removeWithStore },
  });
  return mover;
}

function normalizeMove(
  this: CollectionSchema<any, any>,
  removeSchema: CollectionSchema<any, any>,
  input: any,
  parent: any,
  key: string,
  delegate: INormalizeDelegate,
  _parentEntity?: any,
): any {
  const args = delegate.args;
  const isArray = this.schema instanceof ArraySchema;
  const entitySchema = this.schema.schema;

  // Snapshot existing entity state before normalization overwrites it
  const items = isArray && Array.isArray(input) ? input : [input];
  const existingEntities = items.map(item => {
    const processed = entitySchema.process(item, parent, key, args);
    const pk = `${entitySchema.pk(processed, parent, key, args)}`;
    return {
      pk,
      processed,
      existingEntity: pk ? delegate.getEntity(entitySchema.key, pk) : undefined,
    };
  });

  // Normalize full input (updates entities in store)
  const toNormalize =
    isArray ?
      Array.isArray(input) ?
        input
      : [input]
    : existingEntities[0].pk ? { [existingEntities[0].pk]: input }
    : input;
  const normalizedValue = this.schema.normalize(
    toNormalize,
    parent,
    key,
    delegate,
  );

  const lastArg = args[args.length - 1];
  const collections = delegate.getEntities(this.key);

  // Process each entity's collection membership individually
  if (collections) {
    for (let i = 0; i < existingEntities.length; i++) {
      const { processed, existingEntity } = existingEntities[i];
      const value = isArray ? [(normalizedValue as any[])[i]] : normalizedValue;
      // For arrays, per-entity fields determine membership;
      // lastArg fills in shared path params not on the entity
      const newValues = isArray ? { ...lastArg, ...processed } : lastArg;
      const mergedValues =
        existingEntity ? { ...existingEntity, ...newValues } : newValues;

      const removeFilter =
        existingEntity ?
          (this.createCollectionFilter as any)(
            { ...args[0], ...existingEntity },
            existingEntity,
          )
        : undefined;
      const addFilter = (this.createCollectionFilter as any)(
        { ...args[0], ...newValues },
        mergedValues,
      );

      for (const collectionKey of collections.keys()) {
        const parsed = JSON.parse(collectionKey);
        const shouldRemove = removeFilter?.(parsed);
        const shouldAdd = addFilter(parsed);

        if (shouldRemove && !shouldAdd) {
          delegate.mergeEntity(removeSchema, collectionKey, value);
        } else if (shouldAdd && !shouldRemove) {
          // this.merge is already the addMerge function
          delegate.mergeEntity(this, collectionKey, value);
        }
      }
    }
  }

  return normalizedValue as any;
}

function createIfValid(value: object): any | undefined {
  return Array.isArray(value) ? [...value] : { ...value };
}

// only for arrays
function denormalize(
  this: CollectionSchema<any, any>,
  input: any,
  delegate: IDenormalizeDelegate,
): any {
  return Array.isArray(input) ?
      (this.schema.denormalize(input, delegate) as any)
    : (this.schema.denormalize([input], delegate)[0] as any);
}
/**
 * We call schema.denormalize and schema.normalize directly
 * instead of visit/unvisit as we are not operating on new data
 * so the additional checks in those methods are redundant
 */

function keyFromSchema(schema: PolymorphicInterface) {
  if (schema instanceof ArraySchema) {
    // this assumes the definition of Array/Values is Entity
    return `[${schema.schemaKey()}]`;
  } else if (schema instanceof Values) {
    return `{${schema.schemaKey()}}`;
  }
  return `(${schema.schemaKey()})`;
}
