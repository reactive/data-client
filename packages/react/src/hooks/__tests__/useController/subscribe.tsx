import { CacheProvider } from '@data-client/react';
import { payload } from '__tests__/fixtures';
import { FutureArticleResource } from '__tests__/new';

import { makeRenderDataClient, act } from '../../../../../test';
import useCache from '../../useCache';
import useController from '../../useController';

let renderDataClient: ReturnType<typeof makeRenderDataClient>;

beforeEach(() => {
  renderDataClient = makeRenderDataClient(CacheProvider);
});

describe('subscribe', () => {
  it('should not error on subscribe', async () => {
    const { result } = renderDataClient(() => {
      return {
        data: useCache(FutureArticleResource.get, payload.id),
        subscribe: useController().subscribe,
        unsubscribe: useController().unsubscribe,
      };
    });
    expect(result.current.data).toBeUndefined();
    const ep = FutureArticleResource.get;
    await act(async () => {
      await result.current.subscribe(ep.extend({ pollFrequency: 1000 }), 5);
    });
    await act(async () => {
      await result.current.unsubscribe(ep.extend({ pollFrequency: 1000 }), 5);
    });

    // type tests
    // TODO: move these to own unit tests if/when applicable
    () => {
      // @ts-expect-error
      result.current.subscribe(FutureArticleResource.detail());
      // @ts-expect-error
      result.current.subscribe(FutureArticleResource.detail(), {
        id: payload.id,
      });
      // @ts-expect-error
      result.current.subscribe(FutureArticleResource.create(), payload);
      // @ts-expect-error
      result.current.subscribe(FutureArticleResource.update(), payload);
    };
    // TODO: move these to own unit tests if/when applicable
    () => {
      // @ts-expect-error
      result.current.unsubscribe(FutureArticleResource.detail());
      // @ts-expect-error
      result.current.unsubscribe(FutureArticleResource.detail(), {
        id: payload.id,
      });
      // @ts-expect-error
      result.current.unsubscribe(FutureArticleResource.create(), payload);
      // @ts-expect-error
      result.current.unsubscribe(FutureArticleResource.update(), payload);
    };
  });
});
