import { Schema } from '@data-client/endpoint';

import { ExtractCollection } from './extractCollection.js';

/** Collections in S's members; Seen holds the objects being searched (see ExtractCollection) */
export type ExtractObject<S extends Record<string, any>, Seen = never> = {
  // -? keeps optional members from adding undefined
  [K in keyof S]-?: S[K] extends Schema ? ExtractCollection<S[K], Seen> : never;
}[keyof S];
