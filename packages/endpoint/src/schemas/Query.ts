import type {
  IDenormalizeDelegate,
  INormalizeDelegate,
  Queryable,
  SchemaSimple,
} from '../interface.js';
import type { Denormalize, NormalizeNullable, SchemaArgs } from '../normal.js';

/**
 * Programmatic cache reading
 *
 * @see https://dataclient.io/rest/api/Query
 */
export default class Query<
  S extends Queryable | { [k: string]: Queryable },
  P extends (entries: Denormalize<S>, ...args: any) => any,
> implements SchemaSimple<ReturnType<P> | undefined, ProcessParameters<P, S>> {
  declare schema: S;
  declare process: P;

  /**
   * Programmatic cache reading
   *
   * @see https://dataclient.io/rest/api/Query
   */
  constructor(schema: S, process: P) {
    this.schema = schema;
    this.process = process;
  }

  normalize(input: any, parent: any, key: any, delegate: INormalizeDelegate) {
    // visit, since schema can be an object literal with no normalize()
    return delegate.visit(this.schema, input, parent, key);
  }

  denormalize(input: {}, delegate: IDenormalizeDelegate): ReturnType<P> {
    const value = delegate.unvisit(this.schema, input);
    return (
      typeof value === 'symbol' ? value : (
        this.process(value, ...delegate.args)
      )) as any;
  }

  queryKey(
    args: ProcessParameters<P, S>,
    unvisit: (schema: any, args: any) => any,
  ) {
    return unvisit(this.schema, args);
  }

  declare _denormalizeNullable: (
    input: {},
    delegate: IDenormalizeDelegate,
  ) => ReturnType<P> | undefined;

  declare _normalizeNullable: () => NormalizeNullable<S>;
}

type ProcessParameters<P, S extends Queryable | { [k: string]: Queryable }> =
  P extends (entries: any, ...args: infer Par) => any ?
    Par extends [] ?
      SchemaArgs<S>
    : Par & SchemaArgs<S>
  : SchemaArgs<S>;
