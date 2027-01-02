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
    let pk: string | undefined;
    if (!this.isSingleSchema) {
      type = this.typeOf(input, parent, key);
      if (type === undefined) {
        const stored = this.findStored(input, parent, key, delegate);
        if (!stored) return input;
        ({ type, pk } = stored);
      }
    }
    const entitySchema = type === undefined ? this.schema : this.schema[type];
    if (!entitySchema) return input;

    pk ??= pkGiven(entitySchema, input, parent, key, delegate.args);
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
    // a pk by itself has no members to say its type, but the object it is in might
    if (key === undefined) return undefined;
    try {
      return this.getSchemaAttribute(input, parent, key) ?? undefined;
    } catch {
      return undefined;
    }
  }

  /** The entity in the store with the pk of `input`, which doesn't say its type.
   *
   * undefined when there is none, as there is then nothing to invalidate.
   */
  private findStored(
    input: any,
    parent: any,
    key: string | undefined,
    delegate: INormalizeDelegate,
  ): { type: string; pk: string } | undefined {
    const pkOfType = (type: string, value: any, args: readonly any[]) =>
      pkGiven(
        this.schema[type],
        // process() may change its input, which other types have still to read
        typeof value === 'object' ? { ...value } : value,
        parent,
        key,
        args,
      );
    const candidates = Object.keys(this.schema)
      .map(type => ({ type, pk: pkOfType(type, input, delegate.args) }))
      .filter(({ pk }) => !isMissing(pk));
    const stored = candidates
      .map(({ type, pk }) => ({
        type,
        pk,
        entity: delegate.getEntity(this.schema[type].key, pk),
      }))
      .filter(({ entity }) => entity);
    const isLive = stored.some(({ entity }) => entity !== delegate.INVALID);
    if (candidates.length && !isLive) return undefined;
    // guessing could remove an item that still exists; one already invalid counts,
    // as this could be a repeat of its delete
    if (stored.length > 1) {
      throw new Error(
        `Invalidate can't tell which type to invalidate: ${stored.map(({ type }) => type).join(', ')} all have this pk in the store.
https://dataclient.io/rest/api/Invalidate#with-union-schema`,
      );
    }
    const [found] = stored;
    // a pk that is only from the args, or can't be told apart from one,
    // can be another entity's, like the parent of the one to invalidate
    const isGiven = ({ type, pk }: { type: string; pk: string }) => {
      if (attempt(() => pkOfType(type, input, [])) === pk) return true;
      const fromArgs = attempt(() => pkOfType(type, {}, delegate.args));
      return fromArgs !== undefined && fromArgs !== pk;
    };
    if (found && isGiven(found)) return found;
    if (process.env.NODE_ENV !== 'production') {
      throw missingPkError(Object.keys(this.schema).join(' | '), input);
    }
    return undefined;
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

/** undefined when pk() or process() can't do without what was left out */
function attempt(getPk: () => string): string | undefined {
  try {
    return getPk();
  } catch {
    return undefined;
  }
}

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
