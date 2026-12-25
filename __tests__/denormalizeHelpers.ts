import { fromJS, Map } from 'immutable';

import {
  MemoCache,
  Schema,
  Denormalize,
  DenormalizeNullable,
  IMemoPolicy,
  MemoPolicy,
} from '@data-client/normalizr';

export class SimpleMemoCache {
  private readonly memo: MemoCache;

  constructor(D: IMemoPolicy = MemoPolicy) {
    this.memo = new MemoCache(D);
  }

  denormalize = <S extends Schema>(
    schema: S | undefined,
    input: any,
    entities: any,
    args: any[] = [],
  ): Denormalize<S> | DenormalizeNullable<S> | symbol =>
    this.memo.denormalize(schema, input, entities, args).data as any;
}

export function fromJSEntities(entities: {
  [k: string]: { [k: string]: any };
}) {
  return Map(entities).map(v => Map(v));
}

export function fromJSState(state: {
  entities: {
    [k: string]: { [k: string]: any };
  };
  indexes: {
    [k: string]: { [k: string]: { [field: string]: string } };
  };
}) {
  return {
    entities: fromJSEntities(state.entities),
    indexes: fromJS(state.indexes),
  };
}
