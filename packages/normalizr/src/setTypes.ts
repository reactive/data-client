/** Value types for `Controller.set()`, including batch `set([Entity], rows)` */
// SetValue and its helpers are mirrored in endpoint/src/setTypes.ts; keep in sync
import type { EntityInterface } from './interface.js';
import type { Denormalize } from './types.js';

/** What one row normalizes to: a reference to one stored entity */
type EntityRef = string | { readonly id: string; readonly schema: string };

/** Schemas that write each row to one stored entity: Entity, Union, or Invalidate (batch delete).
 * Query, All and Collection don't: they normalize to lists, or Collection keys by args batch set() lacks. */
type SetEntitySchema = EntityInterface | EntityRefSchema;

/** Union or Invalidate */
type EntityRefSchema = {
  _normalizeNullable(): EntityRef | undefined;
  // excludes Entity and Collection
  pk?: never;
};

/** `[Entity]`, `schema.Array(Entity)` or `schema.Values(Entity)` (or of a Union or Invalidate) */
export type SetManySchema =
  | readonly SetEntitySchema[]
  | {
      readonly schema: SetEntitySchema | Record<string, EntityInterface>;
      // Array and Values; excludes schema.Object, whose queryKey() returns any
      schemaKey(): string;
      queryKey(...args: any): undefined;
      // excludes Entity, whose `any` returns match the members above
      pk?: never;
    };

/** `new Invalidate(Entity)` (or of a Union): not Queryable, since its queryKey() returns undefined */
export type SetInvalidateSchema = EntityRefSchema & {
  // excludes Union
  queryKey(...args: any): undefined;
  // excludes Lazy
  query?: never;
};

type IsUnion<T, U = T> =
  T extends unknown ?
    [U] extends [T] ?
      false
    : true
  : never;

type FunctionKeys<U> = {
  [K in keyof U]: U[K] extends (...args: any) => any ? K : never;
}[keyof U];

/** Raw input for one field: numbers and strings coerce (literals stay exact);
 * objects are pre-normalize */
type SetField<T> =
  T extends number ?
    number extends T ?
      T | string
    : T
  : T extends string ?
    string extends T ?
      T | number
    : T
  : T extends object ? unknown
  : T;

/** Fields of one row (or a coerced primitive); like EntityFields, but distributive
 * and without key remapping (TS 4.0). A Union gets one row per member, so a
 * discriminator like `type` selects the member the other fields are checked against. */
type SetRow<U> =
  // EntityMixin and other untyped entities
  0 extends 1 & U ? { readonly [k: string]: any }
  : U extends object ?
    { readonly [K in Exclude<keyof U, FunctionKeys<U>>]?: SetField<U[K]> }
  : SetField<U>;

/** Keeps S inferred from the schema alone: inferring it from the value too would
 * walk the value's type against every conditional in SetValue (TS 5.4 has NoInfer) */
export type SkipInfer<T, S> = [T][S extends unknown ? 0 : never];

export type SetManyValue<S> =
  S extends readonly (infer E)[] ?
    true extends IsUnion<E> ?
      readonly { 'Use a Union schema for several Entity types': never }[]
    : readonly SetRow<Denormalize<E>>[]
  : SetValue<S>;

/** Raw input `set()` normalizes for a Queryable */
export type SetValue<S> =
  InputSchema<InputSchema<InputSchema<S>>> extends infer N ?
    N extends EntityInterface ? SetRow<Denormalize<N>>
    : // changing a list's items (Collection.push, remove) takes one item or a list
    N extends { _denormalizeList(): infer L } ?
      0 extends 1 & Denormalize<N> ?
        UntypedInput
      : SetInput<Denormalize<N>> | SetInput<L>
    : SetInput<Denormalize<N>>
  : never;

/** Query normalizes with its inner schema; its process() output is not input
 *
 * Applied three times in SetValue to unwrap nested Queries (TS 4.0 has no recursive aliases)
 */
type InputSchema<S> =
  S extends (
    {
      readonly schema: infer Sch;
      process(...args: any): any;
      // excludes Entity, whose static schema and process() match the members above
      pk?: never;
    }
  ) ?
    Sch
  : S;

/** One untyped item (like Scalar's) or a list, whose elements stay unchecked: Entities also take their ids
 *
 * Not an updater function, as push and remove never run it: only functions have Symbol.hasInstance */
type UntypedInput = {
  readonly [k: string]: any;
  readonly [Symbol.hasInstance]?: never;
};

/** Raw input for a denormalized value, like a Collection's list or a Union's row */
type SetInput<T> =
  0 extends 1 & T ? any
  : // not distributive: SetRow splits a Union into its members itself
  [T] extends [readonly (infer U)[]] ? readonly SetRow<U>[]
  : string extends keyof T ? { readonly [k: string]: SetRow<T[keyof T]> }
  : SetRow<T>;
