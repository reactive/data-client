import { PathFunction, ParamData } from 'path-to-regexp';
import { Manager, State, GCInterface, Controller, EndpointInterface as EndpointInterface$1, FetchFunction as FetchFunction$1, Schema as Schema$1, EndpointData as EndpointData$1, EndpointDataNullable as EndpointDataNullable$1, Queryable as Queryable$1, NI as NI$1, SchemaArgs as SchemaArgs$1, DenormalizeNullable as DenormalizeNullable$1, NetworkError as NetworkError$2, UnknownError as UnknownError$1, ResolveType as ResolveType$1, Denormalize as Denormalize$1, ErrorTypes as ErrorTypes$2 } from '@data-client/core';
export { Manager } from '@data-client/core';
import * as React from 'react';
import React__default, { JSX } from 'react';

/** Attempts to infer reasonable input type to construct an Entity */
type EntityFields<U> = {
    readonly [K in keyof U as U[K] extends (...args: any) => any ? never : K]?: U[K] extends number ? U[K] | string : U[K] extends string ? U[K] | number : U[K];
};

type SchemaArgs<S extends Schema> = S extends {
    createIfValid: any;
    pk: any;
    key: string;
    prototype: infer U;
} ? [
    EntityFields<U>
] : S extends ({
    queryKey(args: infer Args, ...rest: any): any;
}) ? Args : S extends {
    [K: string]: any;
} ? ObjectArgs<S> : never;
type ObjectArgs<S extends Record<string, any>> = {
    [K in keyof S]: S[K] extends Schema ? SchemaArgs<S[K]> : never;
}[keyof S];

type AbstractInstanceType<T> = T extends new (...args: any) => infer U ? U : T extends {
    prototype: infer U;
} ? U : never;
type NormalizedEntity<T> = T extends ({
    prototype: infer U;
    schema: infer S;
}) ? {
    [K in Exclude<keyof U, keyof S>]: U[K];
} & {
    [K in keyof S]: string;
} : never;
type DenormalizeObject<S extends Record<string, any>> = {
    [K in keyof S]: S[K] extends Schema ? Denormalize<S[K]> : S[K];
};
type DenormalizeNullableObject<S extends Record<string, any>> = {
    [K in keyof S]: S[K] extends Schema ? DenormalizeNullable<S[K]> : S[K];
};
type NormalizeObject<S extends Record<string, any>> = {
    [K in keyof S]: S[K] extends Schema ? Normalize<S[K]> : S[K];
};
type NormalizedNullableObject<S extends Record<string, any>> = {
    [K in keyof S]: S[K] extends Schema ? NormalizeNullable<S[K]> : S[K];
};
interface NestedSchemaClass<T = any> {
    schema: Record<string, Schema>;
    prototype: T;
}
interface RecordClass<T = any> extends NestedSchemaClass<T> {
    fromJS: (...args: any) => AbstractInstanceType<T>;
}
type DenormalizeNullableNestedSchema<S extends NestedSchemaClass> = keyof S['schema'] extends never ? S['prototype'] : string extends keyof S['schema'] ? S['prototype'] : S['prototype'] & {
    [K in keyof S['schema']]: DenormalizeNullable<S['schema'][K]>;
};
type NormalizeReturnType<T> = T extends (...args: any) => infer R ? R : never;
type Denormalize<S> = S extends {
    createIfValid: any;
    pk: any;
    key: string;
    prototype: infer U;
} ? U : S extends RecordClass ? AbstractInstanceType<S> : S extends {
    denormalize: (...args: any) => any;
} ? ReturnType<S['denormalize']> : S extends Serializable<infer T> ? T : S extends Array<infer F> ? Denormalize<F>[] : S extends {
    [K: string]: any;
} ? DenormalizeObject<S> : S;
type DenormalizeNullable<S> = S extends ({
    createIfValid: any;
    pk: any;
    key: string;
    prototype: any;
    schema: any;
}) ? DenormalizeNullableNestedSchema<S> | undefined : S extends RecordClass ? DenormalizeNullableNestedSchema<S> : S extends {
    _denormalizeNullable: (...args: any) => any;
} ? ReturnType<S['_denormalizeNullable']> : S extends Serializable<infer T> ? T : S extends Array<infer F> ? Denormalize<F>[] | undefined : S extends {
    [K: string]: any;
} ? DenormalizeNullableObject<S> : S;
type Normalize<S> = S extends {
    createIfValid: any;
    pk: any;
    key: string;
    prototype: {};
} ? string : S extends RecordClass ? NormalizeObject<S['schema']> : S extends {
    normalize: (...args: any) => any;
} ? NormalizeReturnType<S['normalize']> : S extends Serializable<infer T> ? T : S extends Array<infer F> ? Normalize<F>[] : S extends {
    [K: string]: any;
} ? NormalizeObject<S> : S;
type NormalizeNullable<S> = S extends {
    createIfValid: any;
    pk: any;
    key: string;
    prototype: {};
} ? string | undefined : S extends RecordClass ? NormalizedNullableObject<S['schema']> : S extends {
    _normalizeNullable: (...args: any) => any;
} ? NormalizeReturnType<S['_normalizeNullable']> : S extends Serializable<infer T> ? T : S extends Array<infer F> ? Normalize<F>[] | undefined : S extends {
    [K: string]: any;
} ? NormalizedNullableObject<S> : S;
interface EntityMap<T = any> {
    readonly [k: string]: EntityInterface<T>;
}

type FunctionKeys<U> = {
    [K in keyof U]: U[K] extends (...args: any) => any ? K : never;
}[keyof U];
/** Raw input for one field: numbers and strings coerce (literals stay exact);
 * objects are pre-normalize */
type SetField<T> = T extends number ? number extends T ? T | string : T : T extends string ? string extends T ? T | number : T : T extends object ? unknown : T;
/** Fields of one row (or a coerced primitive); like EntityFields, but distributive
 * and without key remapping (TS 4.0). A Union gets one row per member, so a
 * discriminator like `type` selects the member the other fields are checked against. */
type SetRow<U> = 0 extends 1 & U ? {
    readonly [k: string]: any;
} : U extends object ? {
    readonly [K in Exclude<keyof U, FunctionKeys<U>>]?: SetField<U[K]>;
} : SetField<U>;
/** Raw input `set()` normalizes for a Queryable */
type SetValue<S> = InputSchema<InputSchema<InputSchema<S>>> extends infer N ? N extends EntityInterface ? SetRow<Denormalize<N>> : N extends {
    _denormalizeList(): infer L;
} ? 0 extends 1 & Denormalize<N> ? UntypedInput : SetInput<Denormalize<N>> | SetInput<L> : SetInput<Denormalize<N>> : never;
/** Query normalizes with its inner schema; its process() output is not input
 *
 * Applied three times in SetValue to unwrap nested Queries (TS 4.0 has no recursive aliases)
 */
type InputSchema<S> = S extends ({
    readonly schema: infer Sch;
    process(...args: any): any;
    pk?: never;
}) ? Sch : S;
/** One untyped item (like Scalar's) or a list, whose elements stay unchecked: Entities also take their ids
 *
 * Not an updater function, as push and remove never run it: only functions have Symbol.hasInstance */
type UntypedInput = {
    readonly [k: string]: any;
    readonly [Symbol.hasInstance]?: never;
};
/** Raw input for a denormalized value, like a Collection's list or a Union's row */
type SetInput<T> = 0 extends 1 & T ? any : [
    T
] extends [readonly (infer U)[]] ? readonly SetRow<U>[] : string extends keyof T ? {
    readonly [k: string]: SetRow<T[keyof T]>;
} : SetRow<T>;

interface NetworkError$1 extends Error {
    status: number;
    response?: Response;
}
interface UnknownError extends Error {
    status?: unknown;
    response?: unknown;
}
type ErrorTypes$1 = NetworkError$1 | UnknownError;

/** Removes Rem's length worth of leading elements from Orig */
type RemoveArray<Orig extends any[], Rem extends any[]> = Rem extends [any, ...infer RestRem] ? Orig extends [any, ...infer RestOrig] ? RemoveArray<RestOrig, RestRem> : never : Orig;

/** Get the Params type for a given Shape */
type EndpointParam<E> = E extends (first: infer A, ...rest: any) => any ? A : E extends {
    key: (first: infer A, ...rest: any) => any;
} ? A : never;
/** What the function's promise resolves to */
type ResolveType<E extends (...args: any) => any> = ReturnType<E> extends Promise<infer R> ? R : never;
/** Data of an endpoint: what it resolves to with no schema, else its denormalized schema
 * @see https://dataclient.io/rest/api/Endpoint#endpointdata
 */
type EndpointData<E extends ((...args: any) => any) & {
    readonly schema?: any;
}> = E['schema'] extends undefined | null ? ResolveType<E> : Denormalize<E['schema']>;
/** EndpointData when it may be missing (null args, or not fetched yet)
 *
 * Endpoint objects that are not functions and have no schema are `any`
 * @see https://dataclient.io/rest/api/Endpoint#endpointdata
 */
type EndpointDataNullable<E extends {
    readonly schema?: any;
}> = E['schema'] extends undefined | null ? E extends (...args: any) => any ? ResolveType<E> | undefined : any : DenormalizeNullable<E['schema']>;
/** The normalized form of an endpoint's data, as stored in the cache */
type ResultEntry<E extends ((...args: any) => any) & {
    readonly schema?: any;
}> = E['schema'] extends undefined | null ? ResolveType<E> : Normalize<E['schema']>;

type PartialParameters<T extends (...args: any[]) => any> = T extends (...args: infer P) => any ? Partial<P> : never;
type EndpointToFunction<E extends (...args: any) => Promise<any>> = (this: E, ...args: Parameters<E>) => ReturnType<E>;

interface SnapshotInterface {
    readonly fetchedAt: number;
    readonly abort: Error;
    /**
     * Gets the (globally referentially stable) response for a given endpoint/args pair from state given.
     * @see https://dataclient.io/docs/api/Snapshot#getResponse
     */
    getResponse<E extends EndpointInterface>(endpoint: E, ...args: readonly [null]): {
        data: EndpointDataNullable<E>;
        expiryStatus: ExpiryStatusInterface;
        expiresAt: number;
    };
    getResponse<E extends EndpointInterface>(endpoint: E, ...args: readonly [...Parameters<E>]): {
        data: EndpointDataNullable<E>;
        expiryStatus: ExpiryStatusInterface;
        expiresAt: number;
    };
    getResponse<E extends Pick<EndpointInterface, 'key' | 'schema' | 'invalidIfStale'>>(endpoint: E, ...args: readonly [...Parameters<E['key']>] | readonly [null]): {
        data: EndpointDataNullable<E>;
        expiryStatus: ExpiryStatusInterface;
        expiresAt: number;
    };
    /**
     * Gets the (globally referentially stable) response for a given endpoint/args pair from state given.
     * @see https://dataclient.io/docs/api/Snapshot#getResponseMeta
     */
    getResponseMeta<E extends EndpointInterface>(endpoint: E, ...args: readonly [null]): {
        data: EndpointDataNullable<E>;
        expiryStatus: ExpiryStatusInterface;
        expiresAt: number;
    };
    getResponseMeta<E extends EndpointInterface>(endpoint: E, ...args: readonly [...Parameters<E>]): {
        data: EndpointDataNullable<E>;
        expiryStatus: ExpiryStatusInterface;
        expiresAt: number;
    };
    getResponseMeta<E extends Pick<EndpointInterface, 'key' | 'schema' | 'invalidIfStale'>>(endpoint: E, ...args: readonly [...Parameters<E['key']>] | readonly [null]): {
        data: EndpointDataNullable<E>;
        expiryStatus: ExpiryStatusInterface;
        expiresAt: number;
    };
    /** @see https://dataclient.io/docs/api/Snapshot#getError */
    getError<E extends EndpointInterface>(endpoint: E, ...args: readonly [...Parameters<E>] | readonly [null]): ErrorTypes$1 | undefined;
    getError<E extends Pick<EndpointInterface, 'key'>>(endpoint: E, ...args: readonly [...Parameters<E['key']>] | readonly [null]): ErrorTypes$1 | undefined;
    /**
     * Retrieved memoized value for any Querable schema
     * @see https://dataclient.io/docs/api/Snapshot#get
     */
    get<S extends Queryable>(schema: S, ...args: SchemaArgs<S> | readonly [null]): DenormalizeNullable<S> | undefined;
}
type ExpiryStatusInterface = 1 | 2 | 3;

type FetchFunction<A extends readonly any[] = any, R = any> = (...args: A) => Promise<R>;
interface EndpointExtraOptions<F extends FetchFunction = FetchFunction, S extends Schema | undefined = undefined> {
    /** Default data expiry length, will fall back to NetworkManager default if not defined */
    readonly dataExpiryLength?: number;
    /** Default error expiry length, will fall back to NetworkManager default if not defined */
    readonly errorExpiryLength?: number;
    /** Poll with at least this frequency in miliseconds */
    readonly pollFrequency?: number;
    /** Marks cached resources as invalid if they are stale */
    readonly invalidIfStale?: boolean;
    /** Determines whether to throw or fallback to */
    errorPolicy?(error: any): 'hard' | 'soft' | undefined;
    /** Enables optimistic updates for this request - uses return value as assumed network response */
    getOptimisticResponse?(snap: SnapshotInterface, ...args: Parameters<F>): OptimisticResponse<F, S>;
    /** User-land extra data to send */
    readonly extra?: any;
}
/** What getOptimisticResponse() returns: the fetch's resolved type, or when that is `any`
 * (no `process()`), the raw input the schema normalizes, like a `Controller.set()` value */
type OptimisticResponse<F extends FetchFunction, S> = undefined extends S ? ResolveType<F> : null extends S ? ResolveType<F> : 0 extends 1 & ResolveType<F> ? SetValue<S> : ResolveType<F>;

type Schema = null | string | {
    [K: string]: any;
} | Schema[] | SchemaSimple | Serializable;
interface Queryable<Args extends readonly any[] = readonly any[]> {
    queryKey(args: Args, unvisit: (...args: any) => any, delegate: {
        getEntity: any;
        getIndex: any;
    }): {};
}
type Serializable<T extends {
    toJSON(): string;
} = {
    toJSON(): string;
}> = (value: any) => T;
interface SchemaSimple<T = any, Args extends readonly any[] = any> {
    /**
     * Normalize a value into entity table form.
     *
     * @param input        The value being normalized.
     * @param parent       The parent object/array/dictionary containing `input`.
     * @param key          The key under which `input` lives on `parent`.
     * @param delegate     Recursive visitor, endpoint args, and store accessors.
     * @param parentEntity Nearest enclosing entity-like schema (one with `pk`),
     *                     tracked automatically by the visit walker. `Scalar`
     *                     uses this to discover its entity binding.
     */
    normalize(input: any, parent: any, key: any, delegate: INormalizeDelegate, parentEntity?: any): any;
    denormalize(input: {}, delegate: IDenormalizeDelegate): T;
    queryKey(args: Args, unvisit: (...args: any) => any, delegate: {
        getEntity: any;
        getIndex: any;
    }): any;
}
interface SchemaClass<T = any, Args extends readonly any[] = any> extends SchemaSimple<T, Args> {
    _normalizeNullable(): any;
    _denormalizeNullable(): any;
}
interface EntityInterface<T = any> extends SchemaSimple {
    createIfValid(props: any): any;
    pk(params: any, parent: any, key: string | undefined, args: any[]): string | number | undefined;
    readonly key: string;
    indexes?: any;
    prototype: T;
}
interface Mergeable {
    key: string;
    merge(existing: any, incoming: any): any;
    mergeWithStore(existingMeta: any, incomingMeta: any, existing: any, incoming: any): any;
    mergeMetaWithStore(existingMeta: any, incomingMeta: any, existing: any, incoming: any): any;
}
/** Represents Array or Values */
interface PolymorphicInterface<T = any, Args extends any[] = any[]> extends SchemaSimple<T, Args> {
    readonly schema: any;
    schemaKey(): string;
    _normalizeNullable(): any;
    _denormalizeNullable(): any;
}
interface NormalizedIndex {
    readonly [entityKey: string]: {
        readonly [indexName: string]: {
            readonly [lookup: string]: string;
        };
    };
}
interface EntityTable {
    [entityKey: string]: {
        [pk: string]: unknown;
    } | undefined;
}
/**
 * Visits next data + schema while recursively normalizing.
 *
 * @param schema The schema to apply to `value`.
 * @param value  The value being visited.
 * @param parent The parent object/array/dictionary that holds `value`.
 *               Schemas that recurse via `visit` should pass their own
 *               `input` (or the surrounding container) here.
 * @param key    The key under which `value` lives on `parent`.
 *
 * The walker internally tracks the nearest enclosing entity-like schema and
 * forwards it to `schema.normalize` as a trailing `parentEntity` argument —
 * see `SchemaSimple.normalize`.
 */
interface Visit {
    (schema: any, value: any, parent: any, key: any): any;
    creating?: boolean;
}
/** Used in denormalize. Lookup to find an entity in the store table */
interface EntityPath {
    key: string;
    pk: string;
}
type IndexPath = [key: string, index: string, value: string];
type EntitiesPath = [key: string];
/** Returns true if a circular reference is found */
interface CheckLoop {
    (entityKey: string, pk: string, input: object): boolean;
}
/** Interface specification for entities state accessor */
interface EntitiesInterface {
    keys(): IterableIterator<string>;
    entries(): IterableIterator<[string, any]>;
}
/** Get normalized Entity from store */
interface GetEntity {
    (key: string, pk: string): any;
}
/** Get PK using an Entity Index */
interface GetIndex {
    /** getIndex('User', 'username', 'ntucker') */
    (...path: IndexPath): string | undefined;
}
/** Accessors to the currently processing state while building query */
interface IQueryDelegate {
    /** Get all entities for a given schema key */
    getEntities(key: string): EntitiesInterface | undefined;
    /** Gets any previously normalized entity from store */
    getEntity: GetEntity;
    /** Get PK using an Entity Index */
    getIndex: GetIndex;
    /** Return to consider results invalid */
    INVALID: symbol;
}
/** Helpers during schema.denormalize() */
interface IDenormalizeDelegate {
    /** Recursive denormalize of nested schemas */
    unvisit(schema: any, input: any): any;
    /** Raw endpoint args. Reading this does NOT contribute to cache
     * invalidation — if your output varies with args, register an `argsKey`
     * so the cache buckets correctly. */
    readonly args: readonly any[];
    /** Adds a memoization dimension to the surrounding cache frame.
     * `fn` must be referentially stable (it doubles as the cache path key).
     * Returns `fn(args)` for convenience. */
    argsKey(fn: (args: readonly any[]) => string | undefined): string | undefined;
}
/** Helpers during schema.normalize() */
interface INormalizeDelegate {
    /** Recursive normalize of nested schemas */
    visit: Visit;
    /** Raw endpoint args for this normalize call */
    readonly args: readonly any[];
    /** Action meta-data for this normalize call */
    readonly meta: {
        fetchedAt: number;
        date: number;
        expiresAt: number;
    };
    /** Get all entities for a given schema key */
    getEntities(key: string): EntitiesInterface | undefined;
    /** Gets any previously normalized entity from store */
    getEntity: GetEntity;
    /** Updates an entity using merge lifecycles when it has previously been set */
    mergeEntity(schema: Mergeable & {
        indexes?: any;
    }, pk: string, incomingEntity: any): void;
    /** Sets an entity overwriting any previously set values */
    setEntity(schema: {
        key: string;
        indexes?: any;
    }, pk: string, entity: any, meta?: {
        fetchedAt: number;
        date: number;
        expiresAt: number;
    }): void;
    /** Invalidates an entity, potentially triggering suspense */
    invalidate(schema: {
        key: string;
    }, pk: string): void;
    /** What getEntity() returns for an invalidated entity */
    readonly INVALID: symbol;
    /** Returns true when we're in a cycle, so we should not continue recursing */
    checkLoop(key: string, pk: string, input: object): boolean;
}
/** Defines a networking endpoint */
interface EndpointInterface<F extends FetchFunction = FetchFunction, S extends Schema | undefined = Schema | undefined, M extends boolean | undefined = boolean | undefined> extends EndpointExtraOptions<F> {
    (...args: Parameters<F>): ReturnType<F>;
    key(...args: Parameters<F>): string;
    readonly sideEffect?: M;
    readonly schema?: S;
}
/** For retrieval requests */
type ReadEndpoint<F extends FetchFunction = FetchFunction, S extends Schema | undefined = Schema | undefined> = EndpointInterface<F, S, undefined>;

interface EndpointOptions<F extends FetchFunction = FetchFunction, S extends Schema | undefined = undefined, M extends boolean | undefined = false> extends EndpointExtraOptions<F, S> {
    key?: (...args: Parameters<F>) => string;
    sideEffect?: M;
    schema?: S;
    /** @see https://dataclient.io/rest/api/Endpoint#signal */
    signal?: AbortSignal | undefined;
    [k: string]: any;
}
interface EndpointExtendOptions<F extends FetchFunction = FetchFunction, S extends Schema | undefined = Schema | undefined, M extends boolean | undefined = boolean | undefined> extends EndpointOptions<F, S, M> {
    fetch?: FetchFunction;
}
type KeyofEndpointInstance = keyof EndpointInstance<FetchFunction>;
type ExtendedEndpoint<O extends EndpointExtendOptions<F>, E extends EndpointInstance<FetchFunction, Schema | undefined, boolean | undefined>, F extends FetchFunction> = EndpointInstance<'fetch' extends keyof O ? Exclude<O['fetch'], undefined> : E['fetch'], 'schema' extends keyof O ? O['schema'] : E['schema'], 'sideEffect' extends keyof O ? O['sideEffect'] : E['sideEffect']> & Omit<O, KeyofEndpointInstance> & Omit<E, KeyofEndpointInstance>;
/**
 * Defines an async data source.
 * @see https://dataclient.io/docs/api/Endpoint
 */
interface EndpointInstance<F extends (...args: any) => Promise<any> = FetchFunction, S extends Schema | undefined = Schema | undefined, M extends boolean | undefined = boolean | undefined> extends EndpointInstanceInterface<F, S, M> {
    extend<E extends EndpointInstance<(...args: any) => Promise<any>, Schema | undefined, boolean | undefined>, O extends EndpointExtendOptions<F, ExtendSchema> & Partial<Omit<E, keyof EndpointInstance<FetchFunction>>> & Record<string, unknown>, ExtendSchema extends Schema | undefined = E['schema']>(this: E, options: Readonly<O> & O & {
        readonly schema?: ExtendSchema;
    }): ExtendedEndpoint<Readonly<O>, E, F>;
}
/**
 * Defines an async data source.
 * @see https://dataclient.io/docs/api/Endpoint
 */
interface EndpointInstanceInterface<F extends FetchFunction = FetchFunction, S extends Schema | undefined = Schema | undefined, M extends boolean | undefined = boolean | undefined> extends EndpointInterface<F, S, M> {
    constructor: EndpointConstructor;
    /**
     * Calls the function, substituting the specified object for the this value of the function, and the specified array for the arguments of the function.
     * @param thisArg The object to be used as the this object.
     * @param argArray A set of arguments to be passed to the function.
     */
    apply<E extends FetchFunction>(this: E, thisArg: ThisParameterType<E>, argArray?: Parameters<E>): ReturnType<E>;
    /**
     * Calls a method of an object, substituting another object for the current object.
     * @param thisArg The object to be used as the current object.
     * @param argArray A list of arguments to be passed to the method.
     */
    call<E extends FetchFunction>(this: E, thisArg: ThisParameterType<E>, ...argArray: Parameters<E>): ReturnType<E>;
    /**
     * For a given function, creates a bound function that has the same body as the original function.
     * The this object of the bound function is associated with the specified object, and has the specified initial parameters.
     * @param thisArg An object to which the this keyword can refer inside the new function.
     * @param argArray A list of arguments to be passed to the new function.
     */
    bind<E extends FetchFunction, P extends PartialParameters<E>>(this: E, thisArg: ThisParameterType<E>, ...args: readonly [...P]): EndpointInstance<(...args: readonly [...RemoveArray<Parameters<E>, P>]) => ReturnType<E>, S, M> & Omit<E, keyof EndpointInstance<FetchFunction>>;
    /** Returns a string representation of a function. */
    toString(): string;
    prototype: any;
    readonly length: number;
    arguments: any;
    caller: F;
    key(...args: Parameters<F>): string;
    readonly sideEffect: M;
    readonly schema: S;
    /** Cancels the fetch: read it as `this.signal`, set it with `extend({ signal })`
     * @see https://dataclient.io/rest/api/Endpoint#signal
     */
    readonly signal?: AbortSignal | undefined;
    fetch: F;
    /** @see https://dataclient.io/rest/api/Endpoint#testKey */
    testKey(key: string): boolean;
}
interface EndpointConstructor {
    /**
     * Defines an async data source.
     * @see https://dataclient.io/docs/api/Endpoint
     */
    new <F extends (this: EndpointInstance<FetchFunction> & E, params?: any, body?: any) => Promise<any>, S extends Schema | undefined = undefined, M extends boolean | undefined = false, E extends Record<string, any> = {}>(fetchFunction: F, options?: EndpointOptions<F, S, M> & E): EndpointInstance<F, S, M> & E;
    readonly prototype: Function;
}
interface ExtendableEndpointConstructor {
    /**
     * Defines an async data source.
     * @see https://dataclient.io/docs/api/Endpoint
     */
    new <F extends (this: EndpointInstanceInterface<FetchFunction> & E, params?: any, body?: any) => Promise<any>, S extends Schema | undefined = undefined, M extends boolean | undefined = false, E extends Record<string, any> = {}>(RestFetch: F, options?: Readonly<EndpointOptions<F, S, M>> & E): EndpointInstanceInterface<F, S, M> & E;
    readonly prototype: Function;
}

declare let Endpoint: EndpointConstructor;


declare let ExtendableEndpoint: ExtendableEndpointConstructor;

/**
 * Entity defines a single (globally) unique object.
 * @see https://dataclient.io/rest/api/EntityMixin
 */
interface IEntityClass<TBase extends Constructor = any> {
    toJSON(): {
        name: string;
        schema: {
            [k: string]: Schema;
        };
        key: string;
    };
    /** Defines nested entities
     *
     * @see https://dataclient.io/rest/api/Entity#schema
     */
    schema: {
        [k: string]: Schema;
    };
    /** Returns the globally unique identifier for the static Entity
     *
     * @see https://dataclient.io/rest/api/Entity#key
     */
    key: string;
    /** Defines indexes to enable lookup by
     *
     * @see https://dataclient.io/rest/api/Entity#indexes
     */
    indexes?: readonly string[] | undefined;
    /** Maximum entity nesting depth for denormalization (default: 64)
     *
     * Set a lower value to truncate deep bidirectional entity graphs earlier.
     * @see https://dataclient.io/rest/api/Entity#maxEntityDepth
     */
    maxEntityDepth?: number | undefined;
    /**
     * A unique identifier for each Entity
     *
     * @see https://dataclient.io/rest/api/Entity#pk
     * @param [value] POJO of the entity or subset used
     * @param [parent] When normalizing, the object which included the entity
     * @param [key] When normalizing, the key where this entity was found
     * @param [args] ...args sent to Endpoint
     */
    pk<T extends (abstract new (...args: any[]) => IEntityInstance & ConstructorInstance<TBase>) & IEntityClass & TBase>(this: T, value: Partial<AbstractInstanceType<T>>, parent?: any, key?: string, args?: readonly any[]): string | number | undefined;
    /** Return true to merge incoming data; false keeps existing entity
     *
     * @see https://dataclient.io/docs/api/Entity#shouldUpdate
     */
    shouldUpdate(existingMeta: {
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): boolean;
    /** Determines the order of incoming entity vs entity already in store
     *
     * @see https://dataclient.io/docs/api/Entity#shouldReorder
     * @returns true if incoming entity should be first argument of merge()
     */
    shouldReorder(existingMeta: {
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): boolean;
    /** Creates new instance copying over defined values of arguments
     *
     * @see https://dataclient.io/docs/api/Entity#merge
     */
    merge(existing: any, incoming: any): any;
    /** Run when an existing entity is found in the store
     *
     * @see https://dataclient.io/docs/api/Entity#mergeWithStore
     */
    mergeWithStore(existingMeta: {
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): any;
    /** Run when an existing entity is found in the store
     *
     * @see https://dataclient.io/docs/api/Entity#mergeMetaWithStore
     */
    mergeMetaWithStore(existingMeta: {
        expiresAt: number;
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        expiresAt: number;
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): {
        expiresAt: number;
        date: number;
        fetchedAt: number;
    };
    /** Factory method to convert from Plain JS Objects.
     *
     * @param [props] Plain Object of properties to assign.
     */
    fromJS<T extends (abstract new (...args: any[]) => IEntityInstance & ConstructorInstance<TBase>) & IEntityClass & TBase>(this: T, props?: Partial<AbstractInstanceType<T>>): AbstractInstanceType<T>;
    /** Called when denormalizing an entity to create an instance when 'valid'
     *
     * @param [props] Plain Object of properties to assign.
     * @see https://dataclient.io/rest/api/Entity#createIfValid
     */
    createIfValid<T extends (abstract new (...args: any[]) => IEntityInstance & ConstructorInstance<TBase>) & IEntityClass & TBase>(this: T, props: Partial<AbstractInstanceType<T>>): AbstractInstanceType<T> | undefined;
    /** Do any transformations when first receiving input
     *
     * @see https://dataclient.io/rest/api/Entity#process
     */
    process(input: any, parent: any, key: string | undefined, args: any[]): any;
    normalize(input: any, parent: any, key: string | undefined, delegate: INormalizeDelegate): any;
    /** Do any transformations when first receiving input
     *
     * @see https://dataclient.io/rest/api/Entity#validate
     */
    validate(processedEntity: any): string | undefined;
    /** Builds a key access the entity without endpoint results
     *
     * @see https://dataclient.io/rest/api/Entity#queryKey
     */
    queryKey(args: readonly any[], unvisit: any, delegate: IQueryDelegate): any;
    denormalize<T extends (abstract new (...args: any[]) => IEntityInstance & ConstructorInstance<TBase>) & IEntityClass & TBase>(this: T, input: any, delegate: IDenormalizeDelegate): AbstractInstanceType<T>;
    /** All instance defaults set */
    readonly defaults: any;
}
interface IEntityInstance {
    /**
     * A unique identifier for each Entity
     *
     * @param [parent] When normalizing, the object which included the entity
     * @param [key] When normalizing, the key where this entity was found
     * @param [args] ...args sent to Endpoint
     */
    pk(parent?: any, key?: string, args?: readonly any[]): string | number | undefined;
}
type Constructor = abstract new (...args: any[]) => {};
/** InstanceType<> for abstract constructor types, which TypeScript 4.2's InstanceType rejects
 *
 * Unlike AbstractInstanceType<>, this resolves constructor type aliases (not just classes)
 */
type ConstructorInstance<T extends abstract new (...args: any) => any> = T extends abstract new (...args: any) => infer R ? R : any;
type IDClass = abstract new (...args: any[]) => {
    id: string | number | undefined;
};
type PKClass = abstract new (...args: any[]) => {
    pk(parent?: any, key?: string, args?: readonly any[]): string | number | undefined;
};
type ValidSchemas<TInstance> = {
    [k in keyof TInstance]?: Schema;
};
type EntityOptions<TInstance extends {}> = {
    readonly schema?: ValidSchemas<TInstance>;
    readonly pk?: ((value: TInstance, parent?: any, key?: string) => string | number | undefined) | keyof TInstance;
    readonly key?: string;
} & {
    readonly [K in Extract<keyof IEntityClass, 'process' | 'merge' | 'expiresAt' | 'createIfValid' | 'mergeWithStore' | 'validate' | 'shouldReorder' | 'shouldUpdate'>]?: IEntityClass<abstract new (...args: any[]) => TInstance>[K];
};
interface RequiredPKOptions<TInstance extends {}> extends EntityOptions<TInstance> {
    readonly pk: ((value: TInstance, parent?: any, key?: string) => string | number | undefined) | keyof TInstance;
}

/**
 * Turns any class into an Entity.
 * @see https://dataclient.io/rest/api/EntityMixin
 */
declare function EntityMixin<TBase extends PKClass>(Base: TBase, opt?: EntityOptions<ConstructorInstance<TBase>>): IEntityClass<TBase> & TBase;
declare function EntityMixin<TBase extends IDClass>(Base: TBase, opt?: EntityOptions<ConstructorInstance<TBase>>): IEntityClass<TBase> & TBase & (new (...args: any[]) => IEntityInstance);
declare function EntityMixin<TBase extends Constructor>(Base: TBase, opt: RequiredPKOptions<ConstructorInstance<TBase>>): IEntityClass<TBase> & TBase & (new (...args: any[]) => IEntityInstance);

declare class PolymorphicSchema {
    private _schemaAttribute;
    protected schema: any;
    constructor(definition: any, schemaAttribute?: string | ((...args: any) => any));
    get isSingleSchema(): boolean;
    define(definition: any): void;
    getSchemaAttribute(input: any, parent: any, key: any): any;
    inferSchema(input: any, parent: any, key: any): any;
    schemaKey(): string;
    normalizeValue(value: any, parent: any, key: any, delegate: {
        visit: Visit;
    }): any;
    denormalizeValue(value: any, unvisit: any): any;
}

type ProcessableEntity = EntityInterface & {
    process: any;
};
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
declare class Invalidate<E extends ProcessableEntity | Record<string, ProcessableEntity> | HoistablePolymorphic> extends PolymorphicSchema {
    /**
     * Marks entity as Invalid.
     *
     * This triggers suspense for all endpoints requiring it.
     * Optional (like variable sized Array and Values) will simply remove the item.
     * @see https://dataclient.io/rest/api/Invalidate
     */
    constructor(entity: E, schemaAttribute?: E extends HoistablePolymorphic ? undefined : E extends Record<string, ProcessableEntity> ? string | ((input: any, parent: any, key: any) => string) : undefined);
    get key(): string;
    normalize(input: any, parent: any, key: string | undefined, delegate: INormalizeDelegate): string | {
        id: string;
        schema: string;
    };
    queryKey(_args: any, _unvisit: unknown, _delegate: unknown): undefined;
    denormalize(id: string | {
        id: string;
        schema: string;
    }, delegate: IDenormalizeDelegate): E extends ProcessableEntity ? AbstractInstanceType<E> : AbstractInstanceType<E[keyof E]>;
    _denormalizeNullable(): (E extends ProcessableEntity ? AbstractInstanceType<E> : AbstractInstanceType<E[keyof E]>) | undefined;
    _normalizeNullable(): string | undefined;
}

type IsAny<T> = 0 extends 1 & T ? true : false;
/** Derives strict Args for LazyQuery from the inner schema S.
 *
 * - Entity: [EntityFields<U>] for queryKey delegation
 * - Collection (or schema with typed queryKey + key): inner schema's Args
 * - Everything else: [Normalize<S>] — pass the parent's raw normalized value
 */
type LazySchemaArgs<S extends Schema> = S extends {
    createIfValid: any;
    pk: any;
    key: string;
    prototype: infer U;
} ? [
    EntityFields<U>
] : S extends ({
    queryKey(args: infer Args, ...rest: any): any;
    key: string;
}) ? IsAny<Args> extends true ? [
    Normalize<S>
] : Args : [Normalize<S>];
/**
 * Skips eager denormalization of a relationship field.
 * Raw normalized values (PKs/IDs) pass through unchanged.
 * Use `.query` with `useQuery` to resolve lazily.
 *
 * @see https://dataclient.io/rest/api/Lazy
 */
declare class Lazy<S extends Schema> implements SchemaSimple {
    schema: S;
    /**
     * @param {Schema} schema - The inner schema (e.g., [Building], Building, Collection)
     */
    constructor(schema: S);
    normalize(input: any, parent: any, key: any, delegate: any): any;
    denormalize(input: {}, _delegate: IDenormalizeDelegate): any;
    queryKey(_args: readonly any[], _unvisit: (...args: any) => any, _delegate: any): undefined;
    /** Queryable schema for use with useQuery() to resolve lazy relationships */
    get query(): LazyQuery<S>;
    private _query;
    _denormalizeNullable: (input: {}, delegate: IDenormalizeDelegate) => any;
    _normalizeNullable: () => NormalizeNullable<S>;
}
/**
 * Resolves lazy relationships via useQuery().
 *
 * queryKey delegates to inner schema's queryKey if available,
 * otherwise passes through args[0] (the raw normalized value).
 */
declare class LazyQuery<S extends Schema, Args = LazySchemaArgs<S>> {
    schema: S;
    constructor(schema: S);
    denormalize(input: {}, delegate: IDenormalizeDelegate): Denormalize<S>;
    queryKey(args: Args, unvisit: (...args: any) => any, delegate: {
        getEntity: any;
        getIndex: any;
    }): any;
    _denormalizeNullable: (input: {}, delegate: IDenormalizeDelegate) => DenormalizeNullable<S>;
}

/**
 * Programmatic cache reading
 *
 * @see https://dataclient.io/rest/api/Query
 */
declare class Query<S extends Queryable | {
    [k: string]: Queryable;
}, P extends (entries: Denormalize<S>, ...args: any) => any> implements SchemaSimple<ReturnType<P> | undefined, ProcessParameters<P, S>> {
    schema: S;
    process: P;
    /**
     * Programmatic cache reading
     *
     * @see https://dataclient.io/rest/api/Query
     */
    constructor(schema: S, process: P);
    normalize(input: any, parent: any, key: any, delegate: INormalizeDelegate): any;
    denormalize(input: {}, delegate: IDenormalizeDelegate): ReturnType<P>;
    queryKey(args: ProcessParameters<P, S>, unvisit: (schema: any, args: any) => any): any;
    _denormalizeNullable: (input: {}, delegate: IDenormalizeDelegate) => ReturnType<P> | undefined;
    _normalizeNullable: () => NormalizeNullable<S>;
}
type ProcessParameters<P, S extends Queryable | {
    [k: string]: Queryable;
}> = P extends (entries: any, ...args: infer Par) => any ? Par extends [] ? SchemaArgs<S> : Par & SchemaArgs<S> : SchemaArgs<S>;

interface ScalarOptions {
    /**
     * Selects the lens value from Endpoint args.
     *
     * The returned value is part of the stored cell key, so it must be stable
     * for a given lens selection.
     */
    lens: (args: readonly any[]) => string | undefined;
    /**
     * Unique namespace for this Scalar's internal entity table.
     */
    key: string;
    /**
     * Entity class this Scalar stores cells for.
     *
     * Optional when used as a field on `Entity.schema`, where the parent Entity
     * is inferred. Required for standalone usage such as `schema.Values`.
     */
    entity?: {
        key: string;
        pk?: (...args: any[]) => string | number | undefined;
    };
}
/**
 * Represents lens-dependent scalar fields on entities.
 *
 * Scalar stores values that belong to an Entity but vary by Endpoint args,
 * such as portfolio-, currency-, or locale-specific columns. Use it as an
 * `Entity.schema` field, or bind `entity` when using it standalone in
 * `schema.Values`.
 *
 * @see https://dataclient.io/rest/api/Scalar
 */
declare class Scalar implements Mergeable {
    readonly key: string;
    readonly lensSelector: (args: readonly any[]) => string | undefined;
    readonly entity: ScalarOptions['entity'];
    readonly entityKey: string | undefined;
    /**
     * Allow normalize to receive primitive field values.
     *
     * Scalar stores per-cell values like `0.5`, so the visit walker must not
     * apply its primitive short-circuit before dispatching to `normalize()`.
     */
    readonly acceptsPrimitives = true;
    /**
     * Represents lens-dependent scalar fields on entities.
     *
     * @see https://dataclient.io/rest/api/Scalar
     */
    constructor(options: ScalarOptions);
    /**
     * The bound Entity's pk for a standalone scalar cell.
     *
     * Prefers the surrounding map key (authoritative for `Values(Scalar)`,
     * where `parent[key] === input`), then falls back to the bound
     * `Entity.pk(...)`. Other shapes — `[Scalar]` top-level (where `key` is
     * `undefined`) or nested under a plain object schema like
     * `{ stock: [Scalar] }` (where `Array.normalize` forwards the parent
     * object's field name as `key`, but `parent[key]` is the enclosing array,
     * not the item) — must derive pk from the item itself.
     *
     * @see https://dataclient.io/rest/api/Scalar#entityPk
     * @param [input] the scalar cell input
     * @param [parent] When normalizing, the object which included the cell
     * @param [key] When normalizing, the surrounding map key (if any)
     * @param [args] ...args sent to Endpoint
     */
    entityPk(input: any, parent: any, key: string | undefined, args: readonly any[]): string | number | undefined;
    createIfValid(props: any): any;
    merge(existing: any, incoming: any): any;
    /**
     * Determines whether an incoming write is older than the stored cell.
     *
     * Defaults to comparing `fetchedAt`, matching Entity behavior so older
     * responses do not overwrite newer values.
     */
    shouldReorder(existingMeta: {
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): boolean;
    mergeWithStore(existingMeta: {
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): any;
    mergeMetaWithStore(existingMeta: {
        fetchedAt: number;
        date: number;
        expiresAt: number;
    }, incomingMeta: {
        fetchedAt: number;
        date: number;
        expiresAt: number;
    }, existing: any, incoming: any): {
        fetchedAt: number;
        date: number;
        expiresAt: number;
    };
    normalize(input: any, parent: any, key: any, delegate: INormalizeDelegate, parentEntity: any): any;
    denormalize(input: any, delegate: IDenormalizeDelegate): any;
    /**
     * Returns the cpks of cells matching the current lens, or undefined.
     *
     * Only consulted when `Scalar` is an endpoint's top-level schema; field
     * usage resolves through the parent entity. Relies on `lens` not
     * containing the cpk delimiter `|`.
     */
    queryKey(args: readonly any[], unvisit: any, delegate: IQueryDelegate): string[] | undefined;
}

type CollectionOptions<Args extends any[] = DefaultArgs, Parent = any> = {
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
} & ({
    /** Sets a default createCollectionFilter for addWith(), push, unshift, and assign.
     *
     * @see https://dataclient.io/rest/api/Collection#createcollectionfilter
     */
    createCollectionFilter?: (...args: Args) => (collectionKey: Record<string, string>) => boolean;
} | {
    /** Test to determine which arg keys should **not** be used for filtering results.
     *
     * @see https://dataclient.io/rest/api/Collection#nonfilterargumentkeys
     */
    nonFilterArgumentKeys?: ((key: string) => boolean) | string[] | RegExp;
});

/** Schema when changing an Array Collection's items (push, unshift, remove, move)
 * Denormalizes one item for a single input, or a list for a list input.
 */
interface CollectionArrayAdder<S extends PolymorphicInterface, Args extends any[] = any[], Parent = any, Normalized = string> extends Omit<CollectionInterface<S, Args, Parent>, 'normalize' | 'denormalize' | '_denormalizeNullable' | '_normalizeNullable'> {
    normalize(input: any, parent: Parent, key: string, delegate: INormalizeDelegate, parentEntity?: any): Normalized;
    /** A list input denormalizes to a list, like the Collection's */
    denormalize(input: readonly any[], delegate: IDenormalizeDelegate): ReturnType<S['denormalize']>;
    denormalize(input: any, delegate: IDenormalizeDelegate): ReturnType<S['denormalize']>[number];
    _denormalizeNullable(): S extends {
        schema: infer T;
    } ? T extends EntityMap<infer U> ? U | undefined : DenormalizeNullable<T> : never;
    _normalizeNullable(): NormalizeNullable<S['schema']>;
    _denormalizeList(): ReturnType<S['denormalize']>;
}
/** CollectionArrayAdder for Array Collections; NotArray for Values Collections */
type ArrayAdder<S extends PolymorphicInterface, Args extends any[], Parent, NotArray = never, Normalized = string, Member = unknown> = S extends {
    denormalize(...args: any): any[];
    schema: Member;
} ? CollectionArrayAdder<S, Args, Parent, Normalized> : NotArray;
/** Schema when assigning to a Values Collection
 * Conceptually only returns a single item
 */
type CollectionValuesAdder<S extends PolymorphicInterface> = S extends ({
    denormalize(...args: any): Record<string, unknown>;
    schema: infer T;
}) ? T : never;
/** Members whose rows have an identity, so move can find them in a list */
type EntityMember = EntityInterface | EntityMap | UnionInstance;
/** Schema to remove/move (by value) from a Collection(Array|Values)
 * Array Collections of Member resolve one item or a list, like push; others conceptually only return a single item
 */
type CollectionArrayOrValuesAdder<S extends PolymorphicInterface, Args extends any[] = any[], Parent = any, Member = EntityMember> = ArrayAdder<S, Args, Parent, S['schema'], ReturnType<S['normalize']>, Member>;
interface CollectionInterface<S extends PolymorphicInterface = any, Args extends any[] = any[], Parent = any> {
    /** Constructs a custom creation schema for this collection
     *
     * @see https://dataclient.io/rest/api/Collection#addWith
     */
    addWith<P extends any[] = Args>(merge: (existing: any, incoming: any) => any, createCollectionFilter?: (...args: P) => (collectionKey: Record<string, string>) => boolean): Collection<S, P>;
    /** Constructs a custom move schema for this collection
     *
     * @see https://dataclient.io/rest/api/Collection#moveWith
     */
    moveWith<P extends any[] = Args>(merge: (existing: any, incoming: any) => any): Collection<S, P>;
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
    pk(value: any, parent: any, key: string, args: any[], parentEntity?: any): string;
    normalize(input: any, parent: Parent, key: string, delegate: INormalizeDelegate, parentEntity?: any): string;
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
    shouldReorder(existingMeta: {
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): boolean;
    /** Run when an existing Collection is found in the store
     *
     * @see https://dataclient.io/docs/api/Collection#mergeWithStore
     */
    mergeWithStore(existingMeta: {
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): any;
    mergeMetaWithStore(existingMeta: {
        expiresAt: number;
        date: number;
        fetchedAt: number;
    }, incomingMeta: {
        expiresAt: number;
        date: number;
        fetchedAt: number;
    }, existing: any, incoming: any): {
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
    denormalize(input: any, delegate: IDenormalizeDelegate): ReturnType<S['denormalize']>;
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
    remove: CollectionArrayOrValuesAdder<S, Args, Parent, EntityMember | Scalar>;
    /** Schema to move items between Collections (remove from old, add to new)
     *
     * Its args identify the item, like getList.move's, instead of the Collection
     * @see https://dataclient.io/rest/api/Collection#move
     */
    move: CollectionArrayOrValuesAdder<S, DefaultArgs, Parent>;
}
type CollectionFromSchema<S extends any[] | PolymorphicInterface = any, Args extends any[] = DefaultArgs, Parent = any> = CollectionInterface<S extends any[] ? Array$1<S[number]> : S, Args, Parent>;
interface CollectionConstructor {
    /**
     * Entities but for Arrays instead of classes
     * @see https://dataclient.io/rest/api/Collection
     */
    new <S extends SchemaSimple[] | PolymorphicInterface = any, Args extends any[] = DefaultArgs, Parent = any>(schema: S, options?: CollectionOptions<Args, Parent>): CollectionFromSchema<S, Args, Parent>;
    readonly prototype: CollectionInterface;
}
type StrategyFunction<T> = (value: any, parent: any, key: string) => T;
type SchemaFunction<K = string, Args = any> = (value: Args, parent: any, key: string) => K;
type SchemaAttribute<K = string, Args = any> = K | SchemaFunction<K, Args>;
type MergeFunction = (entityA: any, entityB: any) => any;
type SchemaAttributeFunction<S extends Schema> = (value: any, parent: any, key: string) => S;
type UnionResult<Choices extends EntityMap> = {
    id: string;
    schema: keyof Choices;
};
type DefaultArgs = [] | [urlParams: Record<string, any>] | [urlParams: Record<string, any>, body: any];

/**
 * Represents arrays
 * @see https://dataclient.io/rest/api/Array
 */
declare class Array$1<S extends Schema = Schema> implements SchemaClass {
  /**
   * Represents arrays
   * @see https://dataclient.io/rest/api/Array
   */
  constructor(
    definition: S,
    schemaAttribute?: S extends EntityMap<infer T> ?
      keyof T | SchemaFunction<keyof S>
    : undefined,
  );

  define(definition: Schema): void;
  readonly isSingleSchema: S extends EntityMap ? false : true;
  schemaKey(): string;
  readonly schema: S;
  normalize(
    input: any,
    parent: any,
    key: any,
    delegate: INormalizeDelegate,
  ): (S extends EntityMap ? UnionResult<S> : Normalize<S>)[];

  _normalizeNullable():
    (S extends EntityMap ? UnionResult<S> : Normalize<S>)[] | undefined;

  _denormalizeNullable():
    (S extends EntityMap<infer T> ? T : Denormalize<S>)[] | undefined;

  denormalize(
    input: {},
    delegate: IDenormalizeDelegate,
  ): (S extends EntityMap<infer T> ? T : Denormalize<S>)[];

  queryKey(
    args: readonly any[],
    unvisit: (...args: any) => any,
    delegate: any,
  ): undefined;
}

/**
 * Retrieves all entities in cache
 *
 * @see https://dataclient.io/rest/api/All
 */
declare class All<
  S extends EntityMap | EntityInterface = EntityMap | EntityInterface,
> implements SchemaClass {
  /**
   * Retrieves all entities in cache
   *
   * @see https://dataclient.io/rest/api/All
   */
  constructor(
    definition: S,
    schemaAttribute?: S extends EntityMap<infer T> ?
      keyof T | SchemaFunction<keyof S>
    : undefined,
  );

  define(definition: Schema): void;
  readonly isSingleSchema: S extends EntityMap ? false : true;
  schemaKey(): string;
  readonly schema: S;
  schemaKey(): string;
  normalize(
    input: any,
    parent: any,
    key: any,
    delegate: INormalizeDelegate,
  ): (S extends EntityMap ? UnionResult<S> : Normalize<S>)[];

  _normalizeNullable():
    (S extends EntityMap ? UnionResult<S> : Normalize<S>)[] | undefined;

  _denormalizeNullable():
    (S extends EntityMap<infer T> ? T : Denormalize<S>)[] | undefined;

  denormalize(
    input: {},
    delegate: IDenormalizeDelegate,
  ): (S extends EntityMap<infer T> ? T : Denormalize<S>)[];

  queryKey(
    // TODO: hack for now to allow for variable arg combinations with Query
    args: [] | [unknown],
    unvisit: (...args: any) => any,
    delegate: IQueryDelegate,
  ): any;
}

/**
 * Represents objects with statically known members
 * @see https://dataclient.io/rest/api/Object
 */
declare class Object$1<
  O extends Record<string, any> = Record<string, any>,
> implements SchemaClass {
  /**
   * Represents objects with statically known members
   * @see https://dataclient.io/rest/api/Object
   */
  constructor(definition: O);
  define(definition: Schema): void;
  readonly schema: O;
  normalize(
    input: any,
    parent: any,
    key: any,
    delegate: INormalizeDelegate,
  ): NormalizeObject<O>;

  _normalizeNullable(): NormalizedNullableObject<O>;

  _denormalizeNullable(): DenormalizeNullableObject<O>;

  denormalize(input: {}, delegate: IDenormalizeDelegate): DenormalizeObject<O>;

  queryKey(
    args: ObjectArgs<O>,
    unvisit: (...args: any) => any,
    delegate: IQueryDelegate,
  ): any;
}

type RequiredMember<
  O extends Record<string | number | symbol, unknown>,
  Required extends keyof O,
> = {
  [K in Required]: O[K];
};

type UnionSchemaToArgs<
  Choices extends EntityMap,
  SchemaAttribute extends
    | keyof AbstractInstanceType<Choices[keyof Choices]>
    | SchemaFunction<keyof Choices>,
> =
  SchemaAttribute extends keyof AbstractInstanceType<Choices[keyof Choices]> ?
    RequiredMember<
      AbstractInstanceType<Choices[keyof Choices]>,
      SchemaAttribute
    >
  : SchemaAttribute extends (value: infer Args, ...rest: any) => unknown ? Args
  : never;

/**
 * Represents polymorphic values.
 * @see https://dataclient.io/rest/api/Union
 */
interface UnionConstructor {
  /**
   * Represents polymorphic values.
   * @see https://dataclient.io/rest/api/Union
   */
  new <
    Choices extends EntityMap,
    SchemaAttribute extends
      | keyof AbstractInstanceType<Choices[keyof Choices]>
      | SchemaFunction<keyof Choices>,
  >(
    definition: Choices,
    schemaAttribute: SchemaAttribute,
  ): UnionInstance<
    Choices,
    Partial<UnionSchemaToArgs<Choices, SchemaAttribute>> &
      Partial<AbstractInstanceType<Choices[keyof Choices]>>
  >;

  readonly prototype: UnionInstance;
}

/**
 * Represents polymorphic values.
 * @see https://dataclient.io/rest/api/Union
 */
interface UnionInstance<
  Choices extends EntityMap = any,
  // unconstrained: TypeScript 4.2-4.4 can't prove UnionConstructor's Args satisfy EntityFields
  Args = EntityFields<AbstractInstanceType<Choices[keyof Choices]>>,
> {
  readonly _hoistable: true;
  define(definition: Schema): void;
  inferSchema: SchemaAttributeFunction<Choices[keyof Choices]>;
  getSchemaAttribute: SchemaFunction<keyof Choices>;
  schemaKey(): string;
  readonly schema: Choices;
  normalize(
    input: any,
    parent: any,
    key: any,
    delegate: INormalizeDelegate,
  ): UnionResult<Choices>;

  _normalizeNullable(): UnionResult<Choices> | undefined;

  _denormalizeNullable():
    AbstractInstanceType<Choices[keyof Choices]> | undefined;

  denormalize(
    input: {},
    delegate: IDenormalizeDelegate,
  ): AbstractInstanceType<Choices[keyof Choices]>;

  queryKey(
    args: [Args],
    unvisit: (...args: any) => any,
    delegate: IQueryDelegate,
  ): { id: any; schema: string };
}

/**
 * Represents polymorphic values.
 * @see https://dataclient.io/rest/api/Union
 */
declare let UnionRoot: UnionConstructor;

/**
 * Represents polymorphic values.
 * @see https://dataclient.io/rest/api/Union
 */
declare class Union<
  Choices extends EntityMap,
  SchemaAttribute extends
    | keyof AbstractInstanceType<Choices[keyof Choices]>
    | SchemaFunction<keyof Choices>,
> extends UnionRoot<Choices, SchemaAttribute> {}

/**
 * Represents variably sized objects
 * @see https://dataclient.io/rest/api/Values
 */
declare class Values<Choices extends Schema = any> implements SchemaClass {
  /**
   * Represents variably sized objects
   * @see https://dataclient.io/rest/api/Values
   */
  constructor(
    definition: Choices,
    schemaAttribute?: Choices extends EntityMap<infer T> ?
      keyof T | SchemaFunction<keyof Choices>
    : undefined,
  );

  define(definition: Schema): void;
  readonly isSingleSchema: Choices extends EntityMap ? false : true;
  schemaKey(): string;
  inferSchema: SchemaAttributeFunction<
    Choices extends EntityMap ? Choices[keyof Choices] : Choices
  >;

  getSchemaAttribute: Choices extends EntityMap ? SchemaFunction<keyof Choices>
  : false;

  readonly schema: Choices;
  normalize(
    input: any,
    parent: any,
    key: any,
    delegate: INormalizeDelegate,
  ): Record<
    string,
    Choices extends EntityMap ? UnionResult<Choices> : Normalize<Choices>
  >;

  _normalizeNullable():
    | Record<
        string,
        Choices extends EntityMap ? UnionResult<Choices>
        : NormalizeNullable<Choices>
      >
    | undefined;

  _denormalizeNullable(): Record<
    string,
    Choices extends EntityMap<infer T> ? T | undefined
    : DenormalizeNullable<Choices>
  >;

  denormalize(
    input: {},
    delegate: IDenormalizeDelegate,
  ): Record<
    string,
    Choices extends EntityMap<infer T> ? T : Denormalize<Choices>
  >;

  queryKey(
    args: readonly any[],
    unvisit: (...args: any) => any,
    delegate: IQueryDelegate,
  ): undefined;
}

/** Collection merge that places incoming items at the start.
 *
 * @see https://dataclient.io/rest/api/Collection#moveWith
 */
declare const unshift: (existing: any, incoming: any) => any;

declare let CollectionRoot: CollectionConstructor;

/**
 * Entities but for Arrays instead of classes
 * @see https://dataclient.io/rest/api/Collection
 */
declare class Collection<
  S extends any[] | PolymorphicInterface = any,
  Args extends any[] = DefaultArgs,
  Parent = any,
> extends CollectionRoot<S, Args, Parent> {}

type schema_d_All<S extends EntityMap | EntityInterface = EntityMap | EntityInterface> = All<S>;
declare const schema_d_All: typeof All;
type schema_d_Collection<S extends any[] | PolymorphicInterface = any, Args extends any[] = DefaultArgs, Parent = any> = Collection<S, Args, Parent>;
declare const schema_d_Collection: typeof Collection;
type schema_d_CollectionArrayAdder<S extends PolymorphicInterface, Args extends any[] = any[], Parent = any, Normalized = string> = CollectionArrayAdder<S, Args, Parent, Normalized>;
type schema_d_CollectionArrayOrValuesAdder<S extends PolymorphicInterface, Args extends any[] = any[], Parent = any, Member = EntityMember> = CollectionArrayOrValuesAdder<S, Args, Parent, Member>;
type schema_d_CollectionConstructor = CollectionConstructor;
type schema_d_CollectionFromSchema<S extends any[] | PolymorphicInterface = any, Args extends any[] = DefaultArgs, Parent = any> = CollectionFromSchema<S, Args, Parent>;
type schema_d_CollectionInterface<S extends PolymorphicInterface = any, Args extends any[] = any[], Parent = any> = CollectionInterface<S, Args, Parent>;
declare const schema_d_CollectionRoot: typeof CollectionRoot;
type schema_d_CollectionValuesAdder<S extends PolymorphicInterface> = CollectionValuesAdder<S>;
type schema_d_DefaultArgs = DefaultArgs;
type schema_d_EntityInterface<T = any> = EntityInterface<T>;
type schema_d_EntityMap<T = any> = EntityMap<T>;
declare const schema_d_EntityMixin: typeof EntityMixin;
type schema_d_Invalidate<E extends ProcessableEntity | Record<string, ProcessableEntity> | HoistablePolymorphic> = Invalidate<E>;
declare const schema_d_Invalidate: typeof Invalidate;
type schema_d_Lazy<S extends Schema> = Lazy<S>;
declare const schema_d_Lazy: typeof Lazy;
type schema_d_MergeFunction = MergeFunction;
type schema_d_Query<S extends Queryable | {
    [k: string]: Queryable;
}, P extends (entries: Denormalize<S>, ...args: any) => any> = Query<S, P>;
declare const schema_d_Query: typeof Query;
type schema_d_Scalar = Scalar;
declare const schema_d_Scalar: typeof Scalar;
type schema_d_SchemaAttribute<K = string, Args = any> = SchemaAttribute<K, Args>;
type schema_d_SchemaAttributeFunction<S extends Schema> = SchemaAttributeFunction<S>;
type schema_d_SchemaClass<T = any, Args extends readonly any[] = any> = SchemaClass<T, Args>;
type schema_d_SchemaFunction<K = string, Args = any> = SchemaFunction<K, Args>;
type schema_d_StrategyFunction<T> = StrategyFunction<T>;
type schema_d_Union<Choices extends EntityMap, SchemaAttribute extends
    | keyof AbstractInstanceType<Choices[keyof Choices]>
    | SchemaFunction<keyof Choices>> = Union<Choices, SchemaAttribute>;
declare const schema_d_Union: typeof Union;
type schema_d_UnionConstructor = UnionConstructor;
type schema_d_UnionInstance<Choices extends EntityMap = any, Args = EntityFields<AbstractInstanceType<Choices[keyof Choices]>>> = UnionInstance<Choices, Args>;
type schema_d_UnionResult<Choices extends EntityMap> = UnionResult<Choices>;
declare const schema_d_UnionRoot: typeof UnionRoot;
type schema_d_Values<Choices extends Schema = any> = Values<Choices>;
declare const schema_d_Values: typeof Values;
declare const schema_d_unshift: typeof unshift;
declare namespace schema_d {
  export { schema_d_All as All, Array$1 as Array, schema_d_Collection as Collection, type schema_d_CollectionArrayAdder as CollectionArrayAdder, type schema_d_CollectionArrayOrValuesAdder as CollectionArrayOrValuesAdder, type schema_d_CollectionConstructor as CollectionConstructor, type schema_d_CollectionFromSchema as CollectionFromSchema, type schema_d_CollectionInterface as CollectionInterface, schema_d_CollectionRoot as CollectionRoot, type schema_d_CollectionValuesAdder as CollectionValuesAdder, type schema_d_DefaultArgs as DefaultArgs, EntityMixin as Entity, type schema_d_EntityInterface as EntityInterface, type schema_d_EntityMap as EntityMap, schema_d_EntityMixin as EntityMixin, schema_d_Invalidate as Invalidate, schema_d_Lazy as Lazy, type schema_d_MergeFunction as MergeFunction, Object$1 as Object, schema_d_Query as Query, schema_d_Scalar as Scalar, type schema_d_SchemaAttribute as SchemaAttribute, type schema_d_SchemaAttributeFunction as SchemaAttributeFunction, type schema_d_SchemaClass as SchemaClass, type schema_d_SchemaFunction as SchemaFunction, type schema_d_StrategyFunction as StrategyFunction, schema_d_Union as Union, type schema_d_UnionConstructor as UnionConstructor, type schema_d_UnionInstance as UnionInstance, type schema_d_UnionResult as UnionResult, schema_d_UnionRoot as UnionRoot, schema_d_Values as Values, schema_d_unshift as unshift };
}

declare const Entity_base: IEntityClass<abstract new (...args: any[]) => {
    pk(parent?: any, key?: string, args?: readonly any[]): string | number | undefined;
}> & (abstract new (...args: any[]) => {
    pk(parent?: any, key?: string, args?: readonly any[]): string | number | undefined;
});
/**
 * Entity defines a single (globally) unique object.
 * @see https://dataclient.io/rest/api/Entity
 */
declare abstract class Entity extends Entity_base {
    /** Control how automatic schema validation is handled
     *
     * `undefined`: Defaults - throw error in worst offense
     * 'warn': only ever warn
     * 'silent': Don't bother with processing at all
     *
     * Note: this only applies to non-nested members.
     */
    protected static automaticValidation?: 'warn' | 'silent';
    /** Factory method to convert from Plain JS Objects.
     *
     * @see https://dataclient.io/rest/api/Entity#fromJS
     * @param [props] Plain Object of properties to assign.
     */
    static fromJS: <T extends typeof Entity>(this: T, props?: Partial<AbstractInstanceType<T>>) => AbstractInstanceType<T>;
    /**
     * A unique identifier for each Entity
     *
     * @see https://dataclient.io/rest/api/Entity#pk
     * @param [value] POJO of the entity or subset used
     * @param [parent] When normalizing, the object which included the entity
     * @param [key] When normalizing, the key where this entity was found
     * @param [args] ...args sent to Endpoint
     */
    static pk: {
        pk<T extends typeof Entity>(this: T, value: Partial<AbstractInstanceType<T>>, parent?: any, key?: string, args?: readonly any[]): string | number | undefined;
    }['pk'];
    /** Do any transformations when first receiving input
     *
     * @see https://dataclient.io/rest/api/Entity#process
     */
    static process(input: any, parent: any, key: string | undefined, args: any[]): any;
    static denormalize: <T extends typeof Entity>(this: T, input: any, delegate: IDenormalizeDelegate) => AbstractInstanceType<T>;
}

declare function validateRequired(processedEntity: any, requiredDefaults: Record<string, unknown>): string | undefined;

/** https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html#the-noinfer-utility-type */
type NI<T> = NoInfer<T>;

type ExtractObject<S extends Record<string, any>> = {
    [K in keyof S]: S[K] extends Schema ? ExtractCollection<S[K]> : never;
}[keyof S];

/** Searches wrappers like Query and Lazy through their `schema` (Entity classes have a `prototype`) */
type ExtractCollection<S extends Schema | undefined> = S extends ({
    push: any;
    unshift: any;
    assign: any;
    remove: any;
    schema: Schema;
}) ? S : S extends Object$1<infer T> ? ExtractObject<T> : S extends {
    schema: infer Q;
    denormalize: any;
    prototype?: undefined;
} ? ExtractObject<{
    schema: Q;
}> : S extends Exclude<Schema, {
    [K: string]: any;
}> ? never : S extends {
    [K: string]: Schema;
} ? ExtractObject<S> : never;

type CleanKey<S extends string> = S extends `"${string}"` ? S extends `"${infer K}"` ? K : S : S;
type KeyName<K extends string> = K extends `*${string}` | `${string}}` ? CleanKey<K extends `*${infer N}}` ? N : K extends `*${infer N}` ? N : K extends `${infer N}}` ? N : K> : CleanKey<K>;
type KeyVal<K extends string> = K extends `*${string}` ? string[] : string | number;
/** Parameters for a given path */
type PathArgs<S extends string> = unknown extends S ? any : PathKeys<S> extends never ? unknown : KeysToArgs<PathKeys<S>>;
/** Like {@link PathArgs} but widened `path: string` collapses to `unknown`,
 *  preventing `(params, body) | (body)` union overloads in ParamFetchWithBody. */
type SoftPathArgs<P extends string> = unknown extends P ? any : string extends P ? unknown : PathArgs<P>;
/** Computes the union of keys for a path string */
type PathKeys<S extends string> = string extends S ? string : S extends `${string}\\${string}` ? S extends `${infer A}\\${':' | '*' | '}'}${infer B}` ? PathKeys<A> | PathKeys<B> : ColonSplits<S> | StarSplits<S> : ColonSplits<S> | StarSplits<S>;
/** Characters that end a :param or *wildcard token */
type PathDelimiter = '/' | '\\' | '%' | '&' | '*' | ':' | '{' | ';' | ',' | '!' | '@';
/** Token after every ':' in S */
type ColonSplits<S extends string> = S extends `${string}:${infer K}` ? PathToken<K> | ColonSplits<K> : never;
/** `*`-prefixed token after every '*' in S */
type StarSplits<S extends string> = S extends `${string}*${infer K}` ? `*${PathToken<K>}` | StarSplits<K> : never;
/** Prefix of K up to (excluding) its first PathDelimiter.
 *
 * Fast path: no delimiter at all, or the first '/' ends a delimiter-free token.
 * The delimiter-union templates without `infer` are matched without instantiation. */
type PathToken<K extends string> = K extends `${string}${PathDelimiter}${string}` ? K extends `${infer H}/${string}` ? H extends `${string}${PathDelimiter}${string}` ? PathTokenSlow<H> : H : PathTokenSlow<K> : K;
/** Cuts at the first occurrence of each delimiter (union); recursing on each
 * candidate converges on the shortest, delimiter-free prefix. */
type PathTokenSlow<K extends string> = K extends `${infer H}${PathDelimiter}${string}` ? PathToken<H> : K;
type KeysToArgs<Key extends string> = OptionalArgs<Key> & (RequiredPathKeys<Key> extends never ? unknown : RequiredArgs<Key>);
/** Wide keys (`string`, template patterns) keep the original key-remapping
 * form so index signatures (and their `keyof`) stay exactly the same. */
type HasWideKey<Key extends string> = true extends (Key extends string ? {} extends {
    [P in Key]: 1;
} ? true : never : never) ? true : false;
type OptionalArgs<Key extends string> = HasWideKey<Key> extends true ? {
    [K in Key as K extends `${string}}` ? KeyName<K> : never]?: KeyVal<K>;
} : {
    [N in KeyName<OptionalPathKeys<Key>>]?: (N extends KeyName<Extract<OptionalPathKeys<Key>, `*${string}`>> ? string[] : never) | (N extends KeyName<Exclude<OptionalPathKeys<Key>, `*${string}`>> ? string | number : never);
};
type RequiredArgs<Key extends string> = HasWideKey<Key> extends true ? {
    [K in Key as K extends `${string}}` ? never : KeyName<K>]: KeyVal<K>;
} : {
    [N in KeyName<RequiredPathKeys<Key>>]: (N extends KeyName<Extract<RequiredPathKeys<Key>, `*${string}`>> ? string[] : never) | (N extends KeyName<Exclude<RequiredPathKeys<Key>, `*${string}`>> ? string | number : never);
};
type OptionalPathKeys<Key extends string> = Extract<Key, `${string}}`>;
type RequiredPathKeys<Key extends string> = Exclude<Key, `${string}}`>;
type PathArgsAndSearch<S extends string> = unknown extends S ? any : Exclude<PathKeys<S>, `${string}}`> extends never ? Record<string, number | string | boolean> | undefined : {
    [K in PathKeys<S> as K extends `${string}}` ? never : KeyName<K>]: KeyVal<K>;
} & Record<string, number | string | string[]>;
/** Removes the last :param or *wildcard token */
type ShortenPath<S extends string> = string extends S ? string : S extends `${infer B}:${infer R}` ? TrimToken<`${B}:${ShortenPath<R>}`> : S extends `${infer B}*${infer R}` ? TrimToken<`${B}*${ShortenPath<R>}`> : '';
type TrimToken<S extends string> = string extends S ? string : S extends `${infer R}:` ? R : S extends `${infer R}*` ? R : S;
type ResourcePath = string;

type OptionsToFunction<O extends PartialRestGenerics, E extends {
    body?: any;
    path?: string;
    method?: string;
}, F extends FetchFunction> = 'path' extends keyof O ? RestFetch<'searchParams' extends keyof O ? O['searchParams'] & PathArgs<Exclude<O['path'], undefined>> : PathArgs<Exclude<O['path'], undefined>>, OptionsToBodyArgument<'body' extends keyof O ? O : E, 'method' extends keyof O ? O['method'] : E['method']>, O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>> : 'body' extends keyof O ? RestFetch<'searchParams' extends keyof O ? O['searchParams'] & PathArgs<Exclude<E['path'], undefined>> : PathArgs<Exclude<E['path'], undefined>>, OptionsToBodyArgument<O, 'method' extends keyof O ? O['method'] : E['method']>, O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>> : 'searchParams' extends keyof O ? RestFetch<O['searchParams'] & PathArgs<Exclude<E['path'], undefined>>, OptionsToBodyArgument<E, 'method' extends keyof O ? O['method'] : E['method']>, O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>> : (this: ThisParameterType<F>, ...args: Parameters<F>) => Promise<O['process'] extends {} ? ReturnType<O['process']> : ResolveType<F>>;
type OptionsToBodyArgument<O extends {
    body?: any;
}, Method extends string | undefined> = Method extends 'POST' | 'PUT' | 'PATCH' | 'DELETE' ? 'body' extends keyof O ? O['body'] : any : undefined;

type EndpointUpdateFunction<Source extends FetchFunction, Schema, Updaters extends Record<string, any> = Record<string, any>> = (source: ResultEntry<Source & {
    schema: Schema;
}>, ...args: Parameters<Source>) => {
    [K in keyof Updaters]: (result: Updaters[K]) => Updaters[K];
};

type ContentType = 'json' | 'blob' | 'text' | 'arrayBuffer' | 'stream';
interface ContentTypeMap {
    blob: Blob;
    text: string;
    arrayBuffer: ArrayBuffer;
    stream: ReadableStream<Uint8Array>;
    json: any;
}
type ContentReturnType<C extends ContentType> = ContentTypeMap[C];
type ContentSchemaGuard<O> = O extends {
    content: 'blob' | 'text' | 'arrayBuffer' | 'stream';
} ? {
    schema?: undefined;
} : {};
interface RestInstanceExtenders {
    /** Creates a child endpoint that inherits from this while overriding provided `options`.
     * @see https://dataclient.io/rest/api/RestEndpoint#extend
     */
    extend<E extends RestInstanceBase, ExtendOptions extends ExtendableRestGenerics | {}>(this: E, options: Readonly<RestEndpointExtendOptions<ExtendOptions, E, E['fetch']> & ExtendOptions> & ExtendOptions & ContentSchemaGuard<ExtendOptions>): RestExtendedEndpoint<ExtendOptions, E>;
}
interface RestInstancePaginators {
    /** Creates an Endpoint to append the next page extending a list for pagination
     * @see https://dataclient.io/rest/api/RestEndpoint#paginated
     */
    paginated<E extends RestInstanceBase<FetchFunction, any, undefined>, A extends any[]>(this: E, removeCursor: (...args: A) => readonly [...Parameters<E>]): PaginationEndpoint<E, A>;
    paginated<E extends RestInstanceBase<FetchFunction, any, undefined>, C extends string>(this: E, cursorField: C): PaginationFieldEndpoint<E, C>;
}
interface RestInstanceBase<F extends FetchFunction = FetchFunction, S extends Schema | undefined = any, M extends boolean | undefined = boolean | undefined, O extends {
    path: string;
    body?: any;
    searchParams?: any;
    method?: string;
} = {
    path: string;
}> extends EndpointInstanceInterface<F, S, M>, RestInstanceExtenders {
    /** @see https://dataclient.io/rest/api/RestEndpoint#body */
    readonly body?: 'body' extends keyof O ? O['body'] : any;
    /** @see https://dataclient.io/rest/api/RestEndpoint#searchParams */
    readonly searchParams?: 'searchParams' extends keyof O ? O['searchParams'] : unknown;
    /** Pattern to construct url based on Url Parameters
     * @see https://dataclient.io/rest/api/RestEndpoint#path
     */
    readonly path: O['path'];
    /** Prepended to all urls
     * @see https://dataclient.io/rest/api/RestEndpoint#urlPrefix
     */
    readonly urlPrefix: string;
    readonly requestInit: RequestInit;
    /** HTTP request method
     * @see https://dataclient.io/rest/api/RestEndpoint#method
     */
    readonly method: (O & {
        method: string;
    })['method'];
    readonly signal: AbortSignal | undefined;
    /** @see https://dataclient.io/rest/api/RestEndpoint#paginationField */
    readonly paginationField?: string;
    /** @see https://dataclient.io/rest/api/RestEndpoint#content */
    readonly content?: ContentType;
    /** Builds the URL to fetch
     * @see https://dataclient.io/rest/api/RestEndpoint#url
     */
    url(...args: Parameters<F>): string;
    /** Encode the searchParams component of the url
     * @see https://dataclient.io/rest/api/RestEndpoint#searchToString
     */
    searchToString(searchParams: Record<string, any>): string;
    /** Prepares RequestInit used in fetch. This is sent to fetchResponse()
     * @see https://dataclient.io/rest/api/RestEndpoint#getRequestInit
     */
    getRequestInit(this: any, body?: RequestInit['body'] | Record<string, unknown> | readonly unknown[]): Promise<RequestInit> | RequestInit;
    /** Called by getRequestInit to determine HTTP Headers
     * @see https://dataclient.io/rest/api/RestEndpoint#getHeaders
     */
    getHeaders(headers: HeadersInit): Promise<HeadersInit> | HeadersInit;
    /** Performs the fetch call
     * @see https://dataclient.io/rest/api/RestEndpoint#fetchResponse
     */
    fetchResponse(input: RequestInfo, init: RequestInit): Promise<Response>;
    /** Takes the Response and parses via .text() or .json()
     * @see https://dataclient.io/rest/api/RestEndpoint#parseResponse
     */
    parseResponse(response: Response): Promise<any>;
    /** Perform any transforms with the parsed result.
     * @see https://dataclient.io/rest/api/RestEndpoint#process
     */
    process(value: any, ...args: Parameters<F>): ResolveType<F>;
    /** Returns true if the provided (fetch) key matches this endpoint.
     * @see https://dataclient.io/rest/api/RestEndpoint#testKey
     */
    testKey(key: string): boolean;
}
interface RestInstance<F extends FetchFunction = FetchFunction, S extends Schema | undefined = any, M extends boolean | undefined = boolean | undefined, O extends {
    path: string;
    body?: any;
    searchParams?: any;
    method?: string;
    paginationField?: string;
} = {
    path: string;
}> extends RestInstanceBase<F, S, M, O>, RestInstancePaginators {
    /** Concatinate the next page of results (GET)
     * @see https://dataclient.io/rest/api/RestEndpoint#getPage
     */
    getPage: 'paginationField' extends keyof O ? O['paginationField'] extends string ? PaginationFieldEndpoint<([keyof F] extends [never] ? (...args: any) => ReturnType<F> : F) & {
        schema: S;
        sideEffect: M;
    } & O, Extract<O['paginationField'], string>> : undefined : undefined;
    /** Create a new item (POST) and `push` to the end
     * @see https://dataclient.io/rest/api/RestEndpoint#push
     */
    push: AddEndpoint<F, ExtractCollection<S>['push'], Omit<O, 'body' | 'method'> & {
        body: OptionsToAdderBodyArgument<O, ExtractCollection<S>['push']> | OptionsToAdderBodyArgument<O, ExtractCollection<S>['push']>[] | FormData;
    }>;
    /** Create a new item (POST) and `unshift` to the beginning
     * @see https://dataclient.io/rest/api/RestEndpoint#unshift
     */
    unshift: AddEndpoint<F, ExtractCollection<S>['unshift'], Omit<O, 'body' | 'method'> & {
        body: OptionsToAdderBodyArgument<O, ExtractCollection<S>['unshift']> | OptionsToAdderBodyArgument<O, ExtractCollection<S>['unshift']>[] | FormData;
    }>;
    /** Create new item(s) (POST) and `Object.assign` merge
     * @see https://dataclient.io/rest/api/RestEndpoint#assign
     */
    assign: AddEndpoint<F, ExtractCollection<S>, Omit<O, 'body' | 'method'> & {
        body: Record<string, OptionsToAdderBodyArgument<O, ExtractCollection<S>['assign']>> | FormData;
    }>;
    /** Remove item(s) (PATCH) from collection
     * @see https://dataclient.io/rest/api/RestEndpoint#remove
     */
    remove: RemoveEndpoint<F, ExtractCollection<S>['remove'], Omit<O, 'body' | 'method'> & {
        body: Partial<OptionsToAdderBodyArgument<O, ExtractCollection<S>['remove']>> | Partial<OptionsToAdderBodyArgument<O, ExtractCollection<S>['remove']>>[] | FormData;
    }>;
    /** Move item between collections (PATCH) - removes from old, adds to new
     * @see https://dataclient.io/rest/api/RestEndpoint#move
     */
    move: MoveEndpoint<F, ExtractCollection<S>['move'], {
        path: 'movePath' extends keyof O ? O['movePath'] & string : O['path'];
        body: Partial<OptionsToAdderBodyArgument<O, ExtractCollection<S>['move']>> | FormData;
    }>;
}
type RestEndpointExtendOptions<O extends PartialRestGenerics, E extends {
    body?: any;
    path?: string;
    schema?: Schema;
    method?: string;
}, F extends FetchFunction> = RestEndpointOptions<OptionsToFunction<O, E, F>, 'schema' extends keyof O ? Extract<O['schema'], Schema | undefined> : E['schema']> & PartialPick<E, keyof E extends ExtendOmitKeys ? never : Exclude<keyof E, ExtendOmitKeys>>;
/** Argument I passed to process(), from Parameters<F>.
 * Indexing a union like `[params] | []` or `[params, body] | [body]` (see ParamFetchNoBody/ParamFetchWithBody)
 * merges position-wise, giving `undefined` where some call omits the argument.
 * Endpoints that take no args, or `{}` as their only alternative to no args, keep `any`, so process(value, params: any) and similar still compile.
 */
type ProcessArg<A extends readonly any[], I extends 0 | 1> = [
    A
] extends [readonly [params?: EmptyParams]] ? any : A[I];
type ExtendOmitKeys = KeyofRestEndpoint | keyof PartialRestGenerics | keyof RestEndpointOptions;
/** Partial<Pick<T, K>> as a single homomorphic mapped type */
type PartialPick<T, K extends keyof T> = {
    [P in K]?: T[P];
};
type OptionsToRestEndpoint<O extends PartialRestGenerics, E extends RestInstanceBase & {
    body?: any;
    paginationField?: string;
}, F extends FetchFunction> = 'path' extends keyof O ? RestType<'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? PathArgs<Exclude<O['path'], undefined>> : O['searchParams'] & PathArgs<Exclude<O['path'], undefined>> : PathArgs<Exclude<O['path'], undefined>>, OptionsToBodyArgument<'body' extends keyof O ? O : E, 'method' extends keyof O ? O['method'] : E['method']>, 'schema' extends keyof O ? O['schema'] : E['schema'], 'sideEffect' extends keyof O ? Extract<O['sideEffect'], boolean | undefined> : 'method' extends keyof O ? MethodToSide<O['method']> : E['sideEffect'], O['process'] extends {} ? ReturnType<O['process']> : 'content' extends keyof O ? ContentReturnType<O['content'] & ContentType> : ResolveType<F>, {
    path: Exclude<O['path'], undefined>;
    body: 'body' extends keyof O ? O['body'] : E['body'];
    searchParams: 'searchParams' extends keyof O ? O['searchParams'] : E['searchParams'];
    method: 'method' extends keyof O ? O['method'] : E['method'];
    paginationField: 'paginationField' extends keyof O ? O['paginationField'] : E['paginationField'];
}> : 'body' extends keyof O ? RestType<'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? PathArgs<Exclude<O['path'], undefined>> : O['searchParams'] & PathArgs<Exclude<E['path'], undefined>> : PathArgs<Exclude<E['path'], undefined>>, OptionsToBodyArgument<O, 'method' extends keyof O ? O['method'] : E['method']>, 'schema' extends keyof O ? O['schema'] : E['schema'], 'sideEffect' extends keyof O ? Extract<O['sideEffect'], boolean | undefined> : 'method' extends keyof O ? MethodToSide<O['method']> : E['sideEffect'], O['process'] extends {} ? ReturnType<O['process']> : 'content' extends keyof O ? ContentReturnType<O['content'] & ContentType> : ResolveType<F>, {
    path: E['path'];
    body: O['body'];
    searchParams: 'searchParams' extends keyof O ? O['searchParams'] : E['searchParams'];
    method: 'method' extends keyof O ? O['method'] : E['method'];
    paginationField: 'paginationField' extends keyof O ? O['paginationField'] : Extract<E['paginationField'], string>;
}> : 'searchParams' extends keyof O ? RestType<[
    O['searchParams']
] extends [undefined] ? PathArgs<Exclude<O['path'], undefined>> : O['searchParams'] & PathArgs<Exclude<E['path'], undefined>>, OptionsToBodyArgument<E, 'method' extends keyof O ? O['method'] : E['method']>, 'schema' extends keyof O ? O['schema'] : E['schema'], 'sideEffect' extends keyof O ? Extract<O['sideEffect'], boolean | undefined> : 'method' extends keyof O ? MethodToSide<O['method']> : E['sideEffect'], O['process'] extends {} ? ReturnType<O['process']> : 'content' extends keyof O ? ContentReturnType<O['content'] & ContentType> : ResolveType<F>, {
    path: E['path'];
    body: E['body'];
    searchParams: O['searchParams'];
    method: 'method' extends keyof O ? O['method'] : E['method'];
    paginationField: 'paginationField' extends keyof O ? O['paginationField'] : Extract<E['paginationField'], string>;
}> : RestInstance<F, 'schema' extends keyof O ? O['schema'] : E['schema'], 'sideEffect' extends keyof O ? Extract<O['sideEffect'], boolean | undefined> : 'method' extends keyof O ? MethodToSide<O['method']> : E['sideEffect'], {
    path: 'path' extends keyof O ? Exclude<O['path'], undefined> : E['path'];
    body: 'body' extends keyof O ? O['body'] : E['body'];
    searchParams: 'searchParams' extends keyof O ? O['searchParams'] : E['searchParams'];
    method: 'method' extends keyof O ? O['method'] : E['method'];
    paginationField: 'paginationField' extends keyof O ? O['paginationField'] : E['paginationField'];
}>;
type RestExtendedEndpoint<O extends PartialRestGenerics, E extends RestInstanceBase & {
    getPage?: unknown;
}> = OptionsToRestEndpoint<O, E & (E extends {
    getPage: {
        paginationField: string;
    };
} ? {
    paginationField: E['getPage']['paginationField'];
} : unknown), RestInstance<(...args: Parameters<E>) => O['process'] extends {} ? Promise<ReturnType<O['process']>> : 'content' extends keyof O ? Promise<ContentReturnType<O['content'] & ContentType>> : ReturnType<E>, 'schema' extends keyof O ? O['schema'] : E['schema'], 'sideEffect' extends keyof O ? Extract<O['sideEffect'], boolean | undefined> : 'method' extends keyof O ? MethodToSide<O['method']> : E['sideEffect']>> & (keyof O extends KeyofRestEndpoint ? unknown : Omit<O, KeyofRestEndpoint>) & (keyof E extends KeyofRestEndpoint ? unknown : Omit<E, KeyofRestEndpoint | keyof O>);
/** PartialRestGenerics without `process`. Options passed to the constructor, extend() and
 * resource().extend() are constrained by this, so RestEndpointOptions' typed `process` member is
 * the only contextual type for process() params.
 */
interface ExtendableRestGenerics {
    /** @see https://dataclient.io/rest/api/RestEndpoint#path */
    readonly path?: string;
    /** @see https://dataclient.io/rest/api/RestEndpoint#schema */
    readonly schema?: Schema | undefined;
    /** @see https://dataclient.io/rest/api/RestEndpoint#method */
    readonly method?: string;
    /** Only used for types */
    /** @see https://dataclient.io/rest/api/RestEndpoint#body */
    body?: any;
    /** Only used for types */
    /** @see https://dataclient.io/rest/api/RestEndpoint#searchParams */
    searchParams?: any;
    /** @see https://dataclient.io/rest/api/RestEndpoint#paginationfield */
    readonly paginationField?: string;
    /** @see https://dataclient.io/rest/api/RestEndpoint#content */
    readonly content?: ContentType;
}
interface PartialRestGenerics extends ExtendableRestGenerics {
    /** @see https://dataclient.io/rest/api/RestEndpoint#process */
    process?(value: any, ...args: any): any;
}
/** Generic types when constructing a RestEndpoint
 *
 * @see https://dataclient.io/rest/api/RestEndpoint#inheritance
 */
interface RestGenerics extends PartialRestGenerics {
    readonly path: string;
}
/** RestGenerics without `process`; see ExtendableRestGenerics */
interface ConstructorRestGenerics extends ExtendableRestGenerics {
    readonly path: string;
}
type PaginationEndpoint<E extends FetchFunction & RestGenerics & {
    sideEffect?: boolean | undefined;
}, A extends any[]> = RestInstanceBase<ParamFetchNoBody<A[0], ResolveType<E>>, E['schema'], E['sideEffect'], Pick<E, 'path' | 'searchParams' | 'body'> & {
    searchParams: Omit<A[0], keyof PathArgs<E['path']>>;
}>;
/** Merge pagination field C into body, making it required */
type PaginationIntoBody<Body, C extends string> = Body & {
    [K in C]: string | number | boolean;
};
/** Paginated searchParams type */
type PaginatedSearchParams<E extends {
    searchParams?: any;
    path?: string;
}, C extends string> = {
    [K in C]: string | number | boolean;
} & E['searchParams'] & PathArgs<Exclude<E['path'], undefined>>;
/** searchParams version: pagination in searchParams, optional body support */
type PaginationFieldInSearchParams<E extends FetchFunction & RestGenerics & {
    sideEffect?: boolean | undefined;
}, C extends string> = RestInstanceBase<ParamFetchNoBody<PaginatedSearchParams<E, C>, ResolveType<E>> | ParamFetchWithBody<PaginatedSearchParams<E, C>, NonNullable<E['body']>, ResolveType<E>>, E['schema'], E['sideEffect'], Pick<E, 'path' | 'searchParams' | 'body'> & {
    searchParams: {
        [K in C]: string | number | boolean;
    } & E['searchParams'];
}> & {
    paginationField: C;
};
/** body version: pagination field is in body (body required) */
type PaginationFieldInBody<E extends FetchFunction & RestGenerics & {
    sideEffect?: boolean | undefined;
}, C extends string> = RestInstanceBase<ParamFetchWithBody<E['searchParams'] & PathArgs<Exclude<E['path'], undefined>>, PaginationIntoBody<E['body'], C>, ResolveType<E>>, E['schema'], E['sideEffect'], Pick<E, 'path' | 'searchParams'> & {
    body: PaginationIntoBody<E['body'], C>;
}> & {
    paginationField: C;
};
/** Retrieves the next page of results by pagination field */
type PaginationFieldEndpoint<E extends FetchFunction & RestGenerics & {
    sideEffect?: boolean | undefined;
}, C extends string> = undefined extends E['body'] ? PaginationFieldInSearchParams<E, C> : C extends keyof E['body'] ? PaginationFieldInBody<E, C> : PaginationFieldInSearchParams<E, C>;
type AddEndpoint<F extends FetchFunction = FetchFunction, S extends Schema | undefined = any, O extends {
    path: string;
    body: any;
    searchParams?: any;
} = {
    path: string;
    body: any;
}> = RestInstanceBase<RestFetch<'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? PathArgs<Exclude<O['path'], undefined>> : O['searchParams'] & PathArgs<Exclude<O['path'], undefined>> : PathArgs<Exclude<O['path'], undefined>>, O['body'], ResolveType<F>>, S, true, Omit<O, 'method'> & {
    method: 'POST';
}>;
type RemoveEndpoint<F extends FetchFunction = FetchFunction, S extends Schema | undefined = any, O extends {
    path: string;
    body: any;
    searchParams?: any;
} = {
    path: string;
    body: any;
}> = RestInstanceBase<RestFetch<'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? PathArgs<Exclude<O['path'], undefined>> : O['searchParams'] & PathArgs<Exclude<O['path'], undefined>> : PathArgs<Exclude<O['path'], undefined>>, O['body'], ResolveType<F>>, S, true, Omit<O, 'method'> & {
    method: 'PATCH';
}>;
type MoveEndpoint<F extends FetchFunction = FetchFunction, S extends Schema | undefined = any, O extends {
    path: string;
    body: any;
} = {
    path: string;
    body: any;
}> = RestInstanceBase<RestFetch<PathArgs<Exclude<O['path'], undefined>>, O['body'], ResolveType<F>>, S, true, Omit<O, 'method' | 'searchParams'> & {
    method: 'PATCH';
}>;
/** When `method` is omitted from `O`, infer it (must stay aligned with `OptionsToBodyArgument`). */
type InferRestMethodWhenOmitted<O extends RestGenerics> = O extends {
    sideEffect: true;
} ? 'POST' : 'body' extends keyof O ? [
    O['body']
] extends [undefined] ? 'GET' : 'POST' : 'GET';
type MethodArgForBodyInference<O extends RestGenerics> = 'method' extends keyof O ? O['method'] : InferRestMethodWhenOmitted<O>;
type OptionsToAdderBodyArgument<O extends {
    body?: any;
}, EntitySchema = any> = 'body' extends keyof O ? O['body'] : Partial<Denormalize<EntitySchema>>;
interface RestEndpointOptions<F extends FetchFunction = FetchFunction, S extends Schema | undefined = undefined> extends EndpointExtraOptions<F, S> {
    /** Prepended to all urls
     * @see https://dataclient.io/rest/api/RestEndpoint#urlPrefix
     */
    urlPrefix?: string;
    requestInit?: RequestInit;
    /** Called by getRequestInit to determine HTTP Headers
     * @see https://dataclient.io/rest/api/RestEndpoint#getHeaders
     */
    getHeaders?(headers: HeadersInit): Promise<HeadersInit> | HeadersInit;
    /** Prepares RequestInit used in fetch. This is sent to fetchResponse()
     * @see https://dataclient.io/rest/api/RestEndpoint#getRequestInit
     */
    getRequestInit?(body: any): Promise<RequestInit> | RequestInit;
    /** Performs the fetch call
     * @see https://dataclient.io/rest/api/RestEndpoint#fetchResponse
     */
    fetchResponse?(input: RequestInfo, init: RequestInit): Promise<any>;
    /** Takes the Response and parses via .text() or .json()
     * @see https://dataclient.io/rest/api/RestEndpoint#parseResponse
     */
    parseResponse?(response: Response): Promise<any>;
    /** @see https://dataclient.io/rest/api/RestEndpoint#content */
    content?: ContentType;
    sideEffect?: boolean | undefined;
    name?: string;
    signal?: AbortSignal;
    fetch?: F;
    key?(...args: Parameters<F>): string;
    url?(...args: Parameters<F>): string;
    /** @see https://dataclient.io/rest/api/RestEndpoint#process */
    process?(value: any, params: ProcessArg<Parameters<F>, 0>, body: ProcessArg<Parameters<F>, 1>, ...rest: any[]): any;
    update?: EndpointUpdateFunction<F, S>;
}
type RestEndpointConstructorOptions<O extends RestGenerics = any> = RestEndpointOptions<RestFetch<unknown extends O ? any : 'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? SoftPathArgs<O['path']> : O['searchParams'] & SoftPathArgs<O['path']> : SoftPathArgs<O['path']>, OptionsToBodyArgument<O, MethodArgForBodyInference<O>>, O['process'] extends {} ? ReturnType<O['process']> : 'content' extends keyof O ? ContentReturnType<O['content'] & ContentType> : any>, O['schema']>;
/** Simplifies endpoint definitions that follow REST patterns
 *
 * @see https://dataclient.io/rest/api/RestEndpoint
 */
interface RestEndpoint$1<O extends RestGenerics = any> extends RestInstance<RestFetch<unknown extends O ? any : 'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? PathArgs<O['path']> : O['searchParams'] & PathArgs<O['path']> : PathArgs<O['path']>, OptionsToBodyArgument<O, MethodArgForBodyInference<O>>, O['process'] extends {} ? ReturnType<O['process']> : 'content' extends keyof O ? ContentReturnType<O['content'] & ContentType> : any>, 'schema' extends keyof O ? O['schema'] : undefined, 'sideEffect' extends keyof O ? Extract<O['sideEffect'], boolean | undefined> : MethodToSide<MethodArgForBodyInference<O>>, 'method' extends keyof O ? O : O & {
    method: InferRestMethodWhenOmitted<O>;
}> {
}
interface RestEndpointConstructor {
    /** Simplifies endpoint definitions that follow REST patterns
     *
     * @see https://dataclient.io/rest/api/RestEndpoint
     */
    new <O extends ConstructorRestGenerics = any>({ method, sideEffect, name, ...options }: RestEndpointConstructorOptions<O> & Readonly<O> & O & ContentSchemaGuard<O>): RestEndpoint$1<O>;
    readonly prototype: RestInstanceBase;
}
type MethodToSide<M> = M extends string ? M extends 'GET' ? undefined : true : undefined;
/** RestEndpoint types simplified */
type RestType<UrlParams = any, Body = any, S extends Schema | undefined = Schema | undefined, M extends boolean | undefined = boolean | undefined, R = any, O extends {
    path: string;
    body?: any;
    searchParams?: any;
    paginationField?: string;
} = {
    path: string;
    paginationField: string;
}> = IfTypeScriptLooseNull<RestInstance<RestFetch<UrlParams, Body, R>, S, M, O>, BodyKind<Body> extends 'none' ? RestTypeNoBody<UrlParams, S, M, R, O> : BodyKind<Body> extends 'required' ? RestTypeWithBody<UrlParams, S, M, Body, R, O> : RestTypeWithBody<UrlParams, S, M, DefinedBody<Body>, R, O> | RestTypeNoBody<UrlParams, S, M, R, O>>;
type RestTypeWithBody<UrlParams = any, S extends Schema | undefined = Schema | undefined, M extends boolean | undefined = boolean | undefined, Body = any, R = any, O extends {
    path: string;
    body?: any;
    searchParams?: any;
} = {
    path: string;
    body: any;
}> = RestInstance<ParamFetchWithBody<UrlParams, Body, R>, S, M, O>;
type RestTypeNoBody<UrlParams = any, S extends Schema | undefined = Schema | undefined, M extends boolean | undefined = boolean | undefined, R = any, O extends {
    path: string;
    body?: undefined;
    searchParams?: any;
} = {
    path: string;
    body: undefined;
}> = RestInstance<ParamFetchNoBody<UrlParams, R>, S, M, O>;
/** Simple parameters, and body fetch functions */
type RestFetch<UrlParams, Body = {}, Resolve = any> = IfTypeScriptLooseNull<ParamFetchNoBody<UrlParams, Resolve> | ParamFetchWithBody<UrlParams, Body, Resolve>, BodyKind<Body> extends 'none' ? ParamFetchNoBody<UrlParams, Resolve> : BodyKind<Body> extends 'required' ? ParamFetchWithBody<UrlParams, Body, Resolve> : ParamFetchWithBody<UrlParams, DefinedBody<Body>, Resolve> | ParamFetchNoBody<UrlParams, Resolve>>;
/** Body members that mean "no body" */
type NoBodyMember = null | undefined | void;
/** Body without its no-body members */
type DefinedBody<Body> = Exclude<Body, NoBodyMember>;
/** Which call signatures a body type gets: 'none' (only null, undefined, void or `unknown`),
 * 'required', or 'optional' (may be null, undefined or void, or is `any`): both.
 *
 * Checks Body as a whole (not distributively), so a union body like `A | B` stays one
 * `(body: A | B)` signature instead of `((body: A) => R) | ((body: B) => R)`, which no
 * `A | B` value can call. Callers branch on the result so only the taken signatures are built.
 */
type BodyKind<Body> = [
    DefinedBody<Body>
] extends [never] ? 'none' : [DefinedBody<Body>] extends [{}] ? [
    Extract<Body, NoBodyMember>
] extends [never] ? 'required' : 'optional' : 'none';
type ParamFetchWithBody<P, B = {}, R = any> = P extends undefined ? (this: EndpointInstanceInterface, body: B) => Promise<R> : {} extends P ? keyof P extends never ? (this: EndpointInstanceInterface, body: B) => Promise<R> : ((this: EndpointInstanceInterface, params: P, body: B) => Promise<R>) | ((this: EndpointInstanceInterface, body: B) => Promise<R>) : (this: EndpointInstanceInterface, params: P, body: B) => Promise<R>;
/** Params of an endpoint with no path or search params: only `{}` */
type EmptyParams = Record<string, never>;
type ParamFetchNoBody<P, R = any> = P extends undefined ? (this: EndpointInstanceInterface) => Promise<R> : {} extends P ? ((this: EndpointInstanceInterface, params: keyof P extends never ? EmptyParams : P) => Promise<R>) | ((this: EndpointInstanceInterface) => Promise<R>) : (this: EndpointInstanceInterface, params: P) => Promise<R>;
type ParamToArgs<P> = P extends undefined ? [] : {} extends P ? keyof P extends never ? [
] : [] | [P] : [P];
type IfTypeScriptLooseNull<Y, N> = 1 | undefined extends 1 ? Y : N;
type KeyofRestEndpoint = keyof RestInstance;
type FromFallBack<K extends keyof E, O, E> = K extends keyof O ? O[K] : E[K];
type FetchMutate<A extends readonly any[] = [any, {}] | [{}], R = any> = (this: RestInstance, ...args: A) => Promise<R>;
type FetchGet<A extends readonly any[] = [any], R = any> = (this: RestInstance, ...args: A) => Promise<R>;
type Defaults<O, D> = {
    [K in keyof O | keyof D]: K extends keyof O ? Exclude<O[K], undefined> : D[Extract<K, keyof D>];
};
type GetEndpoint<O extends {
    readonly path: string;
    readonly schema: Schema;
    /** Only used for types */
    readonly searchParams?: any;
    readonly paginationField?: string;
} = {
    path: string;
    schema: Schema;
}> = RestTypeNoBody<'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? PathArgs<O['path']> : O['searchParams'] & PathArgs<O['path']> : PathArgs<O['path']>, O['schema'], undefined, any, O & {
    method: 'GET';
}>;
type MutateEndpoint<O extends {
    readonly path: string;
    readonly schema: Schema;
    /** Only used for types */
    readonly searchParams?: any;
    /** Only used for types */
    readonly body?: any;
} = {
    path: string;
    body: any;
    schema: Schema;
}> = RestTypeWithBody<'searchParams' extends keyof O ? [
    O['searchParams']
] extends [undefined] ? PathArgs<O['path']> : O['searchParams'] & PathArgs<O['path']> : PathArgs<O['path']>, O['schema'], true, O['body'], any, O & {
    body: any;
    method: 'POST' | 'PUT' | 'PATCH' | 'DELETE';
}>;

/** Simplifies endpoint definitions that follow REST patterns
 *
 * @see https://dataclient.io/rest/api/RestEndpoint
 */
declare let RestEndpoint: RestEndpointConstructor;

declare function getUrlBase(path: string): PathFunction<ParamData>;
declare function getUrlTokens(path: string): Set<string>;

/** true when T is a union */
type IsUnion<T, U = T> = T extends any ? [
    U
] extends [T] ? false : true : never;

type ResourceExtension<R extends {
    [K in ExtendKey]: RestInstanceBase;
}, ExtendKey extends Exclude<Extract<keyof R, string>, 'extend'>, O extends PartialRestGenerics | {}> = {
    [K in keyof R]: K extends ExtendKey ? RestExtendedEndpoint<O, R[K]> : R[K];
};
/** Resource with individual endpoints customized
 *
 */
interface CustomResource<R extends ResourceInterface, O extends ResourceGenerics = {
    path: ResourcePath;
    schema: any;
}, Get extends PartialRestGenerics | {} = any, GetList extends PartialRestGenerics | {} = any, Update extends PartialRestGenerics | {} = any, PartialUpdate extends PartialRestGenerics | {} = any, Delete extends PartialRestGenerics | {} = any> extends Extendable<O> {
    get: unknown extends Get ? R['get'] : PartialRestGenerics extends Get ? R['get'] : RestExtendedEndpoint<Get, R['get']>;
    getList: unknown extends GetList ? R['getList'] : PartialRestGenerics extends GetList ? R['getList'] : RestExtendedEndpoint<GetList, R['getList']>;
    update: unknown extends Update ? R['update'] : PartialRestGenerics extends Update ? R['update'] : RestExtendedEndpoint<Update, R['update']>;
    partialUpdate: unknown extends PartialUpdate ? R['partialUpdate'] : PartialRestGenerics extends PartialUpdate ? R['partialUpdate'] : RestExtendedEndpoint<PartialUpdate, R['partialUpdate']>;
    delete: unknown extends Delete ? R['delete'] : PartialRestGenerics extends Delete ? R['delete'] : RestExtendedEndpoint<Delete, R['delete']>;
}
type ExtendedResource<R extends ResourceInterface, T extends Record<string, EndpointInterface>> = Omit<R, keyof T> & T;
interface ResourceEndpointExtensions<R extends ResourceInterface, Get extends ExtendableRestGenerics = {}, GetList extends ExtendableRestGenerics = {}, Update extends ExtendableRestGenerics = {}, PartialUpdate extends ExtendableRestGenerics = {}, Delete extends ExtendableRestGenerics = {}> {
    readonly get?: EndpointExtensionOptions<R['get'], Get>;
    readonly getList?: EndpointExtensionOptions<R['getList'], GetList>;
    readonly update?: EndpointExtensionOptions<R['update'], Update>;
    readonly partialUpdate?: EndpointExtensionOptions<R['partialUpdate'], PartialUpdate>;
    readonly delete?: EndpointExtensionOptions<R['delete'], Delete>;
}
/** Options extending endpoint `E`. `O` is ExtendableRestGenerics when TypeScript couldn't infer it:
 * options without any of its members (like only getOptimisticResponse) fail its weak type check.
 * Then callbacks take `E`'s args, or `any` when those are a union of tuples, which TypeScript
 * can't infer callback parameters from.
 */
type EndpointExtensionOptions<E extends RestInstanceBase, O extends ExtendableRestGenerics> = RestEndpointOptions<unknown extends O ? EndpointToFunction<E> : ExtendableRestGenerics extends O ? SingleArgsFunction<EndpointToFunction<E>> : OptionsToFunction<O, E, EndpointToFunction<E>>, ExtendableRestGenerics extends O ? E['schema'] : 'schema' extends keyof O ? Extract<O['schema'], Schema | undefined> : E['schema']> & Readonly<O> & O;
type SingleArgsFunction<F extends FetchFunction> = (...args: IsUnion<Parameters<F>> extends false ? Parameters<F> : any) => ReturnType<F>;

interface Extendable<O extends ResourceGenerics = {
    path: ResourcePath;
    schema: any;
}> {
    /** Allows customizing individual endpoints
     *
     * @see https://dataclient.io/rest/api/resource#extend
     */
    extend<R extends {
        [K in ExtendKey]: RestInstanceBase;
    }, const ExtendKey extends Exclude<Extract<keyof R, string>, 'extend'>, ExtendOptions extends ExtendableRestGenerics | {}>(this: R, key: ExtendKey, options: Readonly<RestEndpointExtendOptions<ExtendOptions, R[ExtendKey], EndpointToFunction<R[ExtendKey]>> & ExtendOptions> & ExtendOptions): ResourceExtension<R, ExtendKey, ExtendOptions>;
    extend<R extends {
        get: RestInstanceBase;
    }, const ExtendKey extends string, ExtendOptions extends ExtendableRestGenerics | {}>(this: R, key: ExtendKey extends keyof R ? never : ExtendKey, options: Readonly<RestEndpointExtendOptions<ExtendOptions, R['get'], EndpointToFunction<R['get']>> & ExtendOptions> & ExtendOptions): R & {
        [key in ExtendKey]: RestExtendedEndpoint<ExtendOptions, R['get']>;
    };
    extend<R extends ResourceInterface, Get extends ExtendableRestGenerics = {}, GetList extends ExtendableRestGenerics = {}, Update extends ExtendableRestGenerics = {}, PartialUpdate extends ExtendableRestGenerics = {}, Delete extends ExtendableRestGenerics = {}>(this: R, options: ResourceEndpointExtensions<R, Get, GetList, Update, PartialUpdate, Delete>): CustomResource<R, O, Get, GetList, Update, PartialUpdate, Delete> & Omit<R, keyof ResourceInterface | 'extend'>;
    extend<R extends ResourceInterface, T extends Record<string, EndpointInterface>>(this: R, extender: (baseResource: R) => T): ExtendedResource<R, T>;
}

/** The typed (generic) options for a Resource
 *
 * @see https://dataclient.io/rest/api/resource#function-inheritance-patterns
 */
interface ResourceGenerics {
    /** @see https://dataclient.io/rest/api/resource#path */
    readonly path: ResourcePath;
    /** @see https://dataclient.io/rest/api/resource#schema */
    readonly schema: Schema;
    /** Only used for types */
    /** @see https://dataclient.io/rest/api/resource#body */
    readonly body?: any;
    /** Only used for types */
    /** @see https://dataclient.io/rest/api/resource#searchParams */
    readonly searchParams?: any;
    /** @see https://dataclient.io/rest/api/resource#paginationfield */
    readonly paginationField?: string;
}
/** The untyped options for resource() */
interface ResourceOptions {
    /** @see https://dataclient.io/rest/api/resource#endpoint */
    Endpoint?: typeof RestEndpoint;
    /** @see https://dataclient.io/rest/api/resource#collection */
    Collection?: typeof Collection;
    /** @see https://dataclient.io/rest/api/resource#nonfilterargumentkeys */
    nonFilterArgumentKeys?: ((key: string) => boolean) | string[] | RegExp;
    /** @see https://dataclient.io/rest/api/resource#optimistic */
    optimistic?: boolean;
    /** @see https://dataclient.io/rest/api/resource#urlprefix */
    urlPrefix?: string;
    requestInit?: RequestInit;
    getHeaders?(headers: HeadersInit): Promise<HeadersInit> | HeadersInit;
    getRequestInit?(body: any): Promise<RequestInit> | RequestInit;
    fetchResponse?(input: RequestInfo, init: RequestInit): Promise<any>;
    parseResponse?(response: Response): Promise<any>;
    /** Default data expiry length, will fall back to NetworkManager default if not defined */
    readonly dataExpiryLength?: number;
    /** Default error expiry length, will fall back to NetworkManager default if not defined */
    readonly errorExpiryLength?: number;
    /** Poll with at least this frequency in miliseconds */
    readonly pollFrequency?: number;
    /** Marks cached resources as invalid if they are stale */
    readonly invalidIfStale?: boolean;
    /** Determines whether to throw or fallback to */
    errorPolicy?(error: any): 'hard' | 'soft' | undefined;
}
/** Resources are a collection of methods for a given data model.
 * @see https://dataclient.io/rest/api/resource
 */
interface Resource<O extends ResourceGenerics = {
    path: ResourcePath;
    schema: any;
}> extends Extendable<O> {
    /** Get one item (GET)
     *
     * @see https://dataclient.io/rest/api/resource#get
     */
    get: GetEndpoint<{
        path: O['path'];
        schema: O['schema'];
    }>;
    /** Get an Array of items (GET)
     *
     * @see https://dataclient.io/rest/api/resource#getlist
     */
    getList: 'searchParams' extends keyof O ? GetEndpoint<{
        path: ShortenPath<O['path']>;
        schema: Collection<[
            O['schema']
        ], ParamToArgs<[
            O['searchParams']
        ] extends [undefined] ? KeysToArgs<ShortenPath<O['path']>> : O['searchParams'] & PathArgs<ShortenPath<O['path']>>>>;
        body: 'body' extends keyof O ? O['body'] : Partial<Denormalize<O['schema']>>;
        searchParams: O['searchParams'];
        movePath: O['path'];
    } & Pick<O, 'paginationField'>> : GetEndpoint<{
        path: ShortenPath<O['path']>;
        schema: Collection<[
            O['schema']
        ], ParamToArgs<(Record<string, number | string | boolean> | undefined) & PathArgs<ShortenPath<O['path']>>>>;
        body: 'body' extends keyof O ? O['body'] : Partial<Denormalize<O['schema']>>;
        searchParams: Record<string, number | string | boolean> | undefined;
        movePath: O['path'];
    } & Pick<O, 'paginationField'>>;
    /** Create a new item (POST)
     *
     * @deprecated use Resource.getList.push instead
     */
    create: 'searchParams' extends keyof O ? MutateEndpoint<{
        path: ShortenPath<O['path']>;
        schema: Collection<[O['schema']]>['push'];
        body: CreateBody<O> | CreateBody<O>[] | FormData;
        searchParams: O['searchParams'];
    }> : MutateEndpoint<{
        path: ShortenPath<O['path']>;
        schema: Collection<[O['schema']]>['push'];
        body: CreateBody<O> | CreateBody<O>[] | FormData;
    }>;
    /** Update an item (PUT)
     *
     * @see https://dataclient.io/rest/api/resource#update
     */
    update: 'body' extends keyof O ? MutateEndpoint<{
        path: O['path'];
        body: O['body'];
        schema: O['schema'];
    }> : MutateEndpoint<{
        path: O['path'];
        body: Partial<Denormalize<O['schema']>> | FormData;
        schema: O['schema'];
    }>;
    /** Update an item (PATCH)
     *
     * @see https://dataclient.io/rest/api/resource#partialupdate
     */
    partialUpdate: 'body' extends keyof O ? MutateEndpoint<{
        path: O['path'];
        body: Partial<O['body']>;
        schema: O['schema'];
    }> : MutateEndpoint<{
        path: O['path'];
        body: Partial<Denormalize<O['schema']>> | FormData;
        schema: O['schema'];
    }>;
    /** Delete an item (DELETE)
     *
     * @see https://dataclient.io/rest/api/resource#delete
     */
    delete: RestTypeNoBody<PathArgs<O['path']>, O['schema'] extends EntityInterface & {
        process: any;
    } ? Invalidate<O['schema']> : O['schema'], undefined, Partial<PathArgs<O['path']>>, {
        path: O['path'];
    }>;
}
interface ResourceInterface {
    get: RestInstanceBase;
    getList: RestInstanceBase;
    update: RestInstanceBase;
    partialUpdate: RestInstanceBase;
    delete: RestInstanceBase;
}
/** Matches getList.push's body, since create is getList.push at runtime */
type CreateBody<O extends {
    body?: any;
    schema: Schema;
}> = 'body' extends keyof O ? O['body'] : Partial<Denormalize<O['schema']>>;

/** Creates collection of Endpoints for common operations on a given data/schema.
 *
 * @see https://dataclient.io/rest/api/resource
 */
declare function resource<O extends ResourceGenerics>({ path, schema, Endpoint, Collection, nonFilterArgumentKeys, optimistic, paginationField, ...extraOptions }: Readonly<O> & O & ResourceOptions): Resource<O>;

interface HookableEndpointInterface extends EndpointInterface {
    extend(...args: any): HookableEndpointInterface;
}
/** Turns a collection of Endpoints (Resource) into a collection of hooks.
 * This is useful for Endpoints that need hooks to prepare their fetch requests.
 *
 * @see https://dataclient.io/rest/api/hookifyResource
 */
declare function hookifyResource<R extends {}>(resource: R, useRequestInit: () => RequestInit): HookResource<R>;
type HookResource<R extends {}> = {
    [K in Extract<keyof R, string> as `use${Capitalize<K>}`]: () => R[K];
};

/** An error with a Rest Endpoint fetch
 *
 * @see https://dataclient.io/rest/api/NetworkError
 */
declare class NetworkError extends Error {
    status: number;
    response: Response;
    name: string;
    constructor(response: Response);
    /** Serialize the error for logging and debugging.
     *
     * Error properties are non-enumerable by default, so `JSON.stringify()`
     * on a plain Error produces `{}`. This ensures status, message, and the
     * request URL are always included in serialized output.
     */
    toJSON(): {
        name: string;
        status: number;
        message: string;
        url: string;
    };
}

type DevToolsPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';

interface ProviderProps {
    children: React__default.ReactNode;
    /** Returns new Managers; called once for each store.
     * @see https://dataclient.io/docs/api/DataProvider#managers
     */
    managers?: () => Manager[];
    initialState?: State<unknown>;
    Controller?: new (props: {
        gcPolicy: GCInterface;
    }) => Controller;
    gcPolicy?: GCInterface;
    devButton?: DevToolsPosition | null | undefined;
}
/**
 * Manages state, providing all context needed to use the hooks.
 * @see https://dataclient.io/docs/api/DataProvider
 */
declare function DataProvider({ children, managers, gcPolicy, initialState, Controller, devButton, }: ProviderProps): JSX.Element;

declare const ErrorFallback: ({ error, className, }: {
    error: Error;
    resetErrorBoundary: () => void;
    className?: string;
}) => React.JSX.Element;
//# sourceMappingURL=ErrorFallback.d.ts.map

interface ErrorBoundaryProps<E extends Error> {
    children: React__default.ReactNode;
    /** className prop sent to fallbackComponent */
    className?: string;
    /** Renders when an error is caught */
    fallbackComponent: React__default.ComponentType<{
        error: E;
        resetErrorBoundary: () => void;
        className?: string;
    }>;
    /** Subscription handler to reset error state on events like URL location changes */
    listen?: (resetListener: () => void) => () => void;
}
interface ErrorState<E extends Error> {
    error?: E;
}
/**
 * Reusable React error boundary component
 * @see https://dataclient.io/docs/api/ErrorBoundary
 */
declare class ErrorBoundary<E extends Error> extends React__default.Component<ErrorBoundaryProps<E>, ErrorState<E>> {
    static defaultProps: {
        fallbackComponent: typeof ErrorFallback;
    };
    static getDerivedStateFromError(error: Error): {
        error: Error;
    };
    private unsubscribe;
    state: ErrorState<E>;
    componentDidMount(): void;
    componentDidUpdate(prevProps: Readonly<ErrorBoundaryProps<E>>, prevState: Readonly<ErrorState<E>>, snapshot?: any): void;
    componentWillUnmount(): void;
    listen(): void;
    unlisten(): void;
    render(): JSX.Element;
}

/**
 * Handles loading and error conditions of Suspense
 * @see https://dataclient.io/docs/api/AsyncBoundary
 */
declare function AsyncBoundary({ children, errorComponent, fallback, ...errorProps }: Props): JSX.Element;
declare const _default: typeof AsyncBoundary;

interface Props {
    children: React__default.ReactNode;
    fallback?: React__default.ReactNode;
    errorClassName?: string;
    /** Renders when an error is caught */
    errorComponent?: ErrorBoundaryProps<Error>['fallbackComponent'];
    /** Subscription handler to reset error state on events like URL location changes */
    listen?: ErrorBoundaryProps<Error>['listen'];
}

/**
 * Ensure an endpoint is available.
 * Suspends until it is.
 *
 * `useSuspense` guarantees referential equality globally.
 * @see https://dataclient.io/docs/api/useSuspense
 * @throws {Promise} If data is not yet available.
 * @throws {NetworkError} If fetch fails.
 */
declare function useSuspense<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>]): EndpointData$1<E>;
declare function useSuspense<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>] | readonly [null]): EndpointDataNullable$1<E>;

/**
 * Read an Endpoint's response if it is ready.
 *
 * `useCache` guarantees referential equality globally.
 * @see https://dataclient.io/docs/api/useCache
 */
declare function useCache<E extends Pick<EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | boolean>, 'key' | 'schema' | 'invalidIfStale'>>(endpoint: E, ...args: readonly [...Parameters<E['key']>] | readonly [null]): EndpointDataNullable$1<E>;

/**
 * Query the store.
 *
 * `useQuery` results are globally memoized.
 * @see https://dataclient.io/docs/api/useQuery
 */
declare function useQuery<S extends Queryable$1>(schema: S, ...args: NI$1<SchemaArgs$1<S> | readonly [null]>): DenormalizeNullable$1<S> | undefined;

type ErrorTypes = NetworkError$2 | UnknownError$1;
/**
 * Get any errors for a given request
 * @see https://dataclient.io/docs/api/useError
 */
declare function useError<E extends Pick<EndpointInterface$1, 'key'>>(endpoint: E, ...args: readonly [...Parameters<E['key']>] | readonly [null]): ErrorTypes | undefined;

type UsablePromise<T = any> = PromiseLike<T> & {
    resolved: boolean;
};

/**
 * Fetch an Endpoint if it is not in cache or stale.
 *
 * Return value works with [React.use()](https://react.dev/reference/react/use):
 * `use(useFetch(endpoint, args))` operates like `useSuspense(endpoint, args)`.
 * @see https://dataclient.io/docs/api/useFetch
 */
declare function useFetch<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>]): E['schema'] extends undefined | null ? UsablePromise<ResolveType$1<E>> : UsablePromise<Denormalize$1<E['schema']>>;
declare function useFetch<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>] | readonly [null]): E['schema'] extends undefined | null ? UsablePromise<ResolveType$1<E> | undefined> | undefined : UsablePromise<DenormalizeNullable$1<E['schema']>> | undefined;

/**
 * Keeps a resource fresh by subscribing to updates.
 * @see https://dataclient.io/docs/api/useSubscription
 */
declare function useSubscription<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>] | readonly [null]): void;

type SchemaReturn<S extends Schema$1 | undefined> = {
    data: Denormalize$1<S>;
    loading: false;
    error: undefined;
} | {
    data: DenormalizeNullable$1<S>;
    loading: true;
    error: undefined;
} | {
    data: DenormalizeNullable$1<S>;
    loading: false;
    error: ErrorTypes$2;
};
type AsyncReturn<E> = {
    data: E extends (...args: any) => any ? ResolveType$1<E> : any;
    loading: false;
    error: undefined;
} | {
    data: undefined;
    loading: true;
    error: undefined;
} | {
    data: undefined;
    loading: false;
    error: ErrorTypes$2;
};
/**
 * Use async data with { data, loading, error } (DLE)
 * @see https://dataclient.io/docs/api/useDLE
 */
declare function useDLE<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>]): E['schema'] extends undefined | null ? AsyncReturn<E> : SchemaReturn<E['schema']>;
declare function useDLE<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>] | readonly [null]): {
    data: EndpointDataNullable$1<E>;
    loading: boolean;
    error: ErrorTypes$2 | undefined;
};

/**
 * Imperative control of Reactive Data Client store
 * @see https://dataclient.io/docs/api/useController
 */
declare function useController(): Controller;

/**
 * Ensure an endpoint is available. Keeps it fresh once it is.
 *
 * useSuspense() + useSubscription()
 * @see https://dataclient.io/docs/api/useLive
 * @throws {Promise} If data is not yet available.
 * @throws {NetworkError} If fetch fails.
 */
declare function useLive<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>]): EndpointData$1<E>;
declare function useLive<E extends EndpointInterface$1<FetchFunction$1, Schema$1 | undefined, undefined | false>>(endpoint: E, ...args: readonly [...Parameters<E>] | readonly [null]): EndpointDataNullable$1<E>;

export { type AbstractInstanceType, type AddEndpoint, All, Array$1 as Array, _default as AsyncBoundary, type CheckLoop, Collection, type CollectionArrayAdder, type CollectionOptions, type ContentType, type CustomResource, DataProvider, type DefaultArgs, type Defaults, type Denormalize, type DenormalizeNullable, type DenormalizeNullableObject, type DenormalizeObject, Endpoint, type EndpointData, type EndpointDataNullable, type EndpointExtendOptions, type EndpointExtraOptions, type EndpointInstance, type EndpointInstanceInterface, type EndpointInterface, type EndpointOptions, type EndpointParam, type EndpointToFunction, type EntitiesInterface, type EntitiesPath, Entity, type EntityFields, type EntityInterface, type EntityMap, EntityMixin, type EntityPath, type EntityTable, type ErrorTypes$1 as ErrorTypes, type ExpiryStatusInterface, ExtendableEndpoint, type ExtendableRestGenerics, type ExtendedResource, type FetchFunction, type FetchGet, type FetchMutate, type FromFallBack, type GetEndpoint, type GetEntity, type GetIndex, type HookResource, type HookableEndpointInterface, type IDenormalizeDelegate, type IEntityClass, type IEntityInstance, type INormalizeDelegate, type IQueryDelegate, type RestEndpoint$1 as IRestEndpoint, type IndexPath, Invalidate, type KeyofEndpointInstance, type KeyofRestEndpoint, type KeysToArgs, Lazy, type Mergeable, type MethodToSide, type MoveEndpoint, type MutateEndpoint, type NI, NetworkError, ErrorBoundary as NetworkErrorBoundary, type Normalize, type NormalizeNullable, type NormalizeObject, type NormalizedEntity, type NormalizedIndex, type NormalizedNullableObject, Object$1 as Object, type ObjectArgs, type OptionsToFunction, type PaginationEndpoint, type PaginationFieldEndpoint, type ParamFetchNoBody, type ParamFetchWithBody, type ParamToArgs, type PartialRestGenerics, type PathArgs, type PathArgsAndSearch, type PathKeys, type PolymorphicInterface, Query, type Queryable, type ReadEndpoint, type RecordClass, type RemoveEndpoint, type ResolveType, type Resource, type ResourceEndpointExtensions, type ResourceExtension, type ResourceGenerics, type ResourceInterface, type ResourceOptions, RestEndpoint, type RestEndpointConstructor, type RestEndpointConstructorOptions, type RestEndpointExtendOptions, type RestEndpointOptions, type RestExtendedEndpoint, type RestFetch, type RestGenerics, type RestInstance, type RestInstanceBase, type RestType, type RestTypeNoBody, type RestTypeWithBody, type ResultEntry, Scalar, type Schema, type SchemaArgs, type SchemaClass, type SchemaSimple, type Serializable, type ShortenPath, type SnapshotInterface, Union, type UnknownError, Values, type Visit, resource as createResource, getUrlBase, getUrlTokens, hookifyResource, resource, schema_d as schema, unshift, useCache, useController, useDLE, useError, useFetch, useLive, useQuery, useSubscription, useSuspense, validateRequired };
