import {
  actionTypes,
  type ActionTypes,
  type Manager,
  type Middleware,
  type NetworkManager,
} from '@data-client/react';

import ActionLog, { type LogOptions } from './actionLog';
import { forEachChildSchema, isEntityLike } from './refs';
import type { Wrap } from './wrapManager';

export interface EndpointRecord {
  readonly endpoint: any;
  readonly args: readonly unknown[];
}

/** Remembers each endpoint (and every entity schema reachable from it) as
 * actions pass through, since the store only holds keys and ids.
 * Lives as long as the live preview (across store remounts), as does the
 * `log`, which each store records into through the managers it connects.
 * Never prunes: fine for a playground session, not for a long-lived app. */
export default class SchemaRegistry implements Manager<ActionTypes> {
  readonly endpoints = new Map<string, EndpointRecord>();
  /** Entity table key (`state.entities[key]`) → Entity class, Collection or Scalar */
  readonly entities = new Map<string, any>();
  /** Each store connects to it with its own managers */
  readonly log: ActionLog;

  constructor(logOptions?: LogOptions) {
    this.log = new ActionLog(logOptions);
  }

  middleware: Middleware<ActionTypes> = () => next => action => {
    switch (action.type) {
      case actionTypes.FETCH:
      case actionTypes.SET_RESPONSE:
      case actionTypes.OPTIMISTIC:
        this.endpoints.set(action.key, {
          endpoint: action.endpoint,
          args: action.args,
        });
        this.learn(action.endpoint.schema);
        break;
      case actionTypes.SET:
        this.learn(action.schema);
        break;
    }
    return next(action);
  };

  cleanup() {}

  /** `seen` stops recursive schemas (an Object holding itself) */
  learn(schema: any, seen = new WeakSet<object>()) {
    if (!schema || (typeof schema !== 'object' && typeof schema !== 'function'))
      return;
    if (seen.has(schema)) return;
    seen.add(schema);
    if (isEntityLike(schema)) {
      if (this.entities.get(schema.key) === schema) return;
      this.entities.set(schema.key, schema);
    }
    forEachChildSchema(schema, child => this.learn(child, seen));
  }
}

/** One store's manager chain: its own `managers`, with what `registry` needs
 * around them to learn its schemas and log its actions */
export function loggedManagers(
  registry: SchemaRegistry,
  {
    history,
    replacedHistory,
    managers,
    network,
    observer,
    reportFor,
  }: {
    /** Where the store's actions go in `registry.log` */
    history: number;
    /** A history that may still come back; the log drops any other */
    replacedHistory?: number;
    /** The store's own, in order */
    managers: readonly Manager[];
    /** The one of `managers` that fetches, so the log can tell which fetches
     * it shares with a request in flight */
    network?: NetworkManager;
    /** Watches actions before `managers`; the log doesn't credit it */
    observer?: Manager;
    /** Where a manager's errors go, if it's guarded (see `wrapManager`) */
    reportFor?: (manager: Manager) => Wrap['report'];
  },
): Manager[] {
  const log = registry.log.connect(
    history,
    replacedHistory,
    network && (action => network.skipLogging(action)),
  );
  // the head goes first: it credits each action to the manager whose
  // controller call sent it. The tail goes last: it sees what reaches the
  // store
  return [
    log.head,
    registry,
    ...(observer ? [observer] : []),
    ...log.track(managers, reportFor),
    log.tail,
  ];
}
