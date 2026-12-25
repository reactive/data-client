import { CacheProvider } from '@data-client/react';
import { FixtureEndpoint } from '@data-client/test';
import { payload } from '__tests__/fixtures';
import { FutureArticleResource, GetPhoto } from '__tests__/new';
import { useEffect } from 'react';

import { useCache, useController } from '../..';
import { makeRenderDataClient, act, renderHook } from '../../../../../test';

const detail: FixtureEndpoint = {
  endpoint: FutureArticleResource.get,
  args: [5],
  response: payload,
};

let renderDataClient: ReturnType<typeof makeRenderDataClient>;

beforeEach(() => {
  renderDataClient = makeRenderDataClient(CacheProvider);
});

describe('invalidate', () => {
  it('should not invalidate anything if params is null', () => {
    const { result } = renderDataClient(
      () => {
        return {
          data: useCache(FutureArticleResource.get, 5),
          controller: useController(),
        };
      },
      { initialFixtures: [detail] },
    );
    expect(result.current.data).toBeDefined();
    act(() => {
      result.current.controller.invalidate(FutureArticleResource.get, null);
    });
    expect(result.current.data).toBeDefined();
  });

  it('should result in useCache having no entry', () => {
    const { result } = renderDataClient(
      () => {
        return {
          data: useCache(FutureArticleResource.get, 5),
          controller: useController(),
        };
      },
      { initialFixtures: [detail] },
    );
    expect(result.current.data).toBeDefined();
    act(() => {
      result.current.controller.invalidate(FutureArticleResource.get, 5);
    });
    expect(result.current.data).toBeUndefined();
  });

  it('should return the same === function each time', () => {
    const track = jest.fn();

    const { rerender } = renderHook(() => {
      const invalidate = useController().invalidate;
      useEffect(track, [invalidate]);
    });
    expect(track.mock.calls.length).toBe(1);
    for (let i = 0; i < 4; ++i) {
      rerender();
    }
    expect(track.mock.calls.length).toBe(1);
  });

  it('should work with ArrayBuffer shapes', () => {
    const userId = '5';
    const response = new ArrayBuffer(10);
    const { result, waitForNextUpdate } = renderDataClient(
      () => {
        return {
          data: useCache(GetPhoto, { userId }),
          controller: useController(),
        };
      },
      {
        initialFixtures: [
          {
            endpoint: GetPhoto,
            response,
            args: [{ userId }],
          },
        ],
      },
    );
    expect(result.current.data).toEqual(response);
    act(() => {
      result.current.controller.invalidate(GetPhoto, { userId });
    });
    expect(result.current.data).toBeUndefined();
  });
});
