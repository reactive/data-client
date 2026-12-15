import { Endpoint } from '@data-client/rest';

import { estimateNext } from '@/model/estimate';

/** The local model's estimate of how often each next word follows `history`, as shares. */
export const getEstimate = new Endpoint(
  ({ model, history }: { model: string; history: readonly string[] }) =>
    estimateNext(model, history),
  { name: 'getEstimate' },
);
