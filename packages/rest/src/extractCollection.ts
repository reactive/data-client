import { Schema, schema } from '@data-client/endpoint';

/** Finds the first Collection in a schema, depth-first in key order */
export default function extractCollection<
  M extends <C extends schema.Collection>(collection: C) => any,
  S extends Schema | undefined,
>(s: S, mapper: M): ExtractCollection<S> | undefined {
  if (typeof s !== 'object' || s === undefined || Array.isArray(s)) return;
  if (s instanceof schema.Collection) {
    return mapper(s as any);
  }
  const objCopy: Record<string, Schema> = {
    ...(s instanceof schema.Object ? (s as any).schema : s),
  };
  for (const k in objCopy) {
    if (!objCopy[k]) continue;
    const collection = extractCollection(objCopy[k], mapper);
    if (collection) return collection;
  }
}

/** Collections, or anything with their adders */
type CollectionLike = {
  push: any;
  unshift: any;
  assign: any;
  remove: any;
  move: any;
  schema: Schema;
};

/** Stands in for `any`, which would replace the types beside it */
type Untyped = symbol;

/** Schemas among an object's members. Others, like `count: 0`, are only defaults.
 * `unknown` has its own check because it extends Schema when `strict` is off. */
type SchemaMembers<S> = {
  [K in keyof S]: 0 extends 1 & S[K] ? Untyped
  : unknown extends S[K] ? never
  : Extract<S[K], Schema>;
}[keyof S];

/** Replaces each wrapper in a union with the schemas inside it; Collections stay */
type Unwrap<S> =
  S extends CollectionLike | Untyped ? S
  : // wrappers like Object, Query and Lazy (Entity classes have a `prototype`)
  S extends { schema: infer Q; denormalize: any; prototype?: undefined } ?
    0 extends 1 & Q ?
      Untyped
    : Q
  : // arrays, functions and Entity classes are not searched
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  S extends readonly unknown[] | Function ? never
  : S extends object ? SchemaMembers<S>
  : never;

/** Collections in a schema, up to eight objects deep (`schema.Object` counts as two).
 *
 * A union when there are several, as types can't tell which key comes first.
 * Optional and nullable ones count, as they are used when present.
 * When there are none, `any` if an `any` member could hold one, or else `never`.
 * Levels are written out because recursion never ends on self-referencing types.
 */
export type ExtractCollection<S extends Schema | undefined> =
  // conditional so declaration files print this type's name, not its expansion
  Unwrap<Unwrap<Unwrap<Unwrap<Unwrap<Unwrap<Unwrap<Unwrap<S>>>>>>>> extends (
    infer C
  ) ?
    [Extract<C, CollectionLike>] extends [never] ?
      Untyped extends Extract<C, Untyped> ?
        any
      : never
    : Extract<C, CollectionLike>
  : never;
