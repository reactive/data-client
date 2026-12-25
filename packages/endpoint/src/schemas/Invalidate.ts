import { isImmutable } from './ImmutableUtils.js';
import PolymorphicSchema from './Polymorphic.js';
import { pkOf } from './utils.js';
import type {
  EntityInterface,
  IDenormalizeDelegate,
  INormalizeDelegate,
} from '../interface.js';
import type { AbstractInstanceType } from '../normal.js';

type ProcessableEntity = EntityInterface & { process: any };

/** Structural type for hoistable polymorphic schemas like Union */
type HoistablePolymorphic = {
  readonly _hoistable: true;
  schema: any;
  getSchemaAttribute: (...args: any) => any;
};

/**
 * Marks entity as Invalid.
 *
 * This triggers suspense for all endpoints requiring it.
 * Optional (like variable sized Array and Values) will simply remove the item.
 * @see https://dataclient.io/rest/api/Invalidate
 */
export default class Invalidate<
  E extends
    | ProcessableEntity
    | Record<string, ProcessableEntity>
    | HoistablePolymorphic,
> extends PolymorphicSchema {
  /**
   * Marks entity as Invalid.
   *
   * This triggers suspense for all endpoints requiring it.
   * Optional (like variable sized Array and Values) will simply remove the item.
   * @see https://dataclient.io/rest/api/Invalidate
   */
  constructor(
    entity: E,
    schemaAttribute?: E extends HoistablePolymorphic ? undefined
    : E extends Record<string, ProcessableEntity> ?
      string | ((input: any, parent: any, key: any) => string)
    : undefined,
  ) {
    if (process.env.NODE_ENV !== 'production' && !entity) {
      throw new Error('Invalidate schema requires "entity" option.');
    }
    super(entity, schemaAttribute);
  }

  get key(): string {
    return this.schemaKey();
  }

  /** Lets `new Invalidate(Post)` take a pk by itself, like `'5'` */
  readonly acceptsPrimitives = true;

  normalize(
    input: any,
    parent: any,
    key: string | undefined,
    delegate: INormalizeDelegate,
  ): string | { id: string; schema: string } {
    // like an Entity's, a falsy pk is "no reference"; a bare `true` says that it worked, not which pk
    if (!input || input === true) return input;

    let type: string | undefined;
    let entitySchema = this.schema;
    if (!this.isSingleSchema) {
      type =
        this.typeOf(input, parent, key) ??
        this.findStoredType(input, parent, key, delegate);
      entitySchema = type === undefined ? undefined : this.schema[type];
    }
    if (!entitySchema) return input;

    const pk = pkGiven(entitySchema, input, parent, key, delegate.args);
    if (process.env.NODE_ENV !== 'production' && isMissing(pk)) {
      throw missingPkError(entitySchema.key, input);
    }

    // any queued updates are meaningless with delete, so we should just set it
    // and creates will have a different pk
    delegate.invalidate(entitySchema, pk);

    return type === undefined ? pk : { id: pk, schema: type };
  }

  /** What `schemaAttribute` gives, or undefined when `input` doesn't say its type */
  private typeOf(input: any, parent?: any, key?: any): string | undefined {
    if (typeof input === 'object')
      return this.getSchemaAttribute(input, parent, key) ?? undefined;
    // A pk by itself has no members, but its parent might say its type.
    // The same answer without the parent is only a function's default.
    const type = this.tryTypeOf(input, parent, key);
    return type === this.tryTypeOf(input) ? undefined : type;
  }

  /** undefined when `schemaAttribute` needs an object, or its parent */
  private tryTypeOf(input: any, parent?: any, key?: any): string | undefined {
    try {
      return this.getSchemaAttribute(input, parent, key) ?? undefined;
    } catch {
      return undefined;
    }
  }

  /** The type whose entity is in the store, for input that doesn't say its type.
   *
   * undefined when none is, as there is then nothing to invalidate.
   */
  private findStoredType(
    input: any,
    parent: any,
    key: string | undefined,
    delegate: INormalizeDelegate,
  ): string | undefined {
    const candidates = Object.keys(this.schema)
      .map(type => ({
        type,
        entityKey: this.schema[type].key,
        pk: pkGiven(this.schema[type], input, parent, key, delegate.args),
      }))
      .filter(({ pk }) => !isMissing(pk));
    if (process.env.NODE_ENV !== 'production' && !candidates.length) {
      throw missingPkError(Object.keys(this.schema).join(' | '), input);
    }
    const stored = candidates.filter(({ entityKey, pk }) => {
      const entity = delegate.getEntity(entityKey, pk);
      return entity && entity !== delegate.INVALID;
    });
    // guessing could remove an item that still exists
    if (stored.length > 1) {
      throw new Error(
        `Invalidate can't tell which type to invalidate: ${stored.map(({ type }) => type).join(', ')} all have this pk in the store.
https://dataclient.io/rest/api/Invalidate#with-union-schema`,
      );
    }
    return stored[0]?.type;
  }

  queryKey(_args: any, _unvisit: unknown, _delegate: unknown): undefined {
    return undefined;
  }

  denormalize(
    id: string | { id: string; schema: string },
    delegate: IDenormalizeDelegate,
  ): E extends ProcessableEntity ? AbstractInstanceType<E>
  : AbstractInstanceType<E[keyof E]> {
    // fetch() resolves what the server sent, which might not say its type
    if (
      !this.isSingleSchema &&
      !(id as any).schema &&
      !isImmutable(id) &&
      (typeof id !== 'object' || this.typeOf(id) === undefined)
    )
      return id as any;
    // denormalizeValue handles both single entity and polymorphic cases
    return this.denormalizeValue(id, delegate.unvisit) as any;
  }

  /* istanbul ignore next */
  _denormalizeNullable():
    | (E extends ProcessableEntity ? AbstractInstanceType<E>
      : AbstractInstanceType<E[keyof E]>)
    | undefined {
    return {} as any;
  }

  /* istanbul ignore next */
  _normalizeNullable(): string | undefined {
    return {} as any;
  }
}

/** Input is an object to compute the pk from, or the pk itself */
const pkGiven = (
  entity: any,
  input: any,
  parent: any,
  key: string | undefined,
  args: readonly any[],
) =>
  typeof input === 'object' ?
    pkOf(entity, input, parent, key, args)
  : `${input}`;

const isMissing = (pk: string) => pk === '' || pk === 'undefined';

function missingPkError(schemaKey: string, input: any) {
  const error = new Error(
    `Missing usable primary key when normalizing response.

  This is likely due to a malformed response.
  Try inspecting the network response or fetch() return value.
  Or use debugging tools: https://dataclient.io/docs/getting-started/debugging
  Learn more about schemas: https://dataclient.io/docs/api/schema

  Invalidate(Entity): Invalidate(${schemaKey})
  Value (processed): ${input && JSON.stringify(input, null, 2)}
  `,
  );
  (error as any).status = 400;
  return error;
}
