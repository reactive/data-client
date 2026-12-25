import { CacheProvider } from '@data-client/react';
import { makeRenderDataClient, renderHook, act } from '@data-client/test';
import { FixtureEndpoint } from '@data-client/test';
import { payload } from '__tests__/fixtures';
import { CoolerArticleResource, GetPhoto } from '__tests__/new';
import { useEffect } from 'react';

import { useCache, useController, useSuspense } from '../..';

const detail: FixtureEndpoint = {
  endpoint: CoolerArticleResource.get,
  args: [{ id: 5 }],
  response: payload,
};

let renderDataClient: ReturnType<typeof makeRenderDataClient>;

let errorSpy: jest.SpyInstance;
beforeAll(() => {
  errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterAll(() => {
  errorSpy.mockRestore();
});
beforeEach(() => {
  renderDataClient = makeRenderDataClient(CacheProvider);
});

describe('expireAll', () => {
  // TODO: this test isn't really testing much
  it('should not expire anything not matching', () => {
    const { result, controller } = renderDataClient(
      () => {
        return {
          data: useCache(CoolerArticleResource.get, { id: 5 }),
        };
      },
      { initialFixtures: [detail], resolverFixtures: [detail] },
    );
    expect(result.current.data).toBeDefined();
    act(() => {
      controller.expireAll(CoolerArticleResource.update);
    });
    expect(result.current.data).toBeDefined();
    act(() => {
      controller.expireAll(CoolerArticleResource.getList);
    });
    expect(result.current.data).toBeDefined();
  });

  it('should suspend when invalidIfStale is used', () => {
    const throws: Promise<any>[] = [];

    const { result, controller } = renderDataClient(
      () => {
        try {
          return {
            data: useSuspense(
              CoolerArticleResource.get.extend({ invalidIfStale: true }),
              { id: 5 },
            ),
          };
        } catch (e: any) {
          if (typeof e.then === 'function') {
            if (e !== throws[throws.length - 1]) {
              throws.push(e);
            }
          }
          throw e;
        }
      },
      { initialFixtures: [detail], resolverFixtures: [detail] },
    );
    expect(throws.length).toBe(0);
    expect(result.current.data).toBeDefined();
    act(() => {
      controller.expireAll(CoolerArticleResource.get);
    });
    // react 19 throws twice
    expect(throws.length).toBeGreaterThanOrEqual(1);
  });

  it('should *not* suspend when invalidIfStale is false', () => {
    const throws: Promise<any>[] = [];

    const { result, controller } = renderDataClient(
      () => {
        try {
          return {
            data: useSuspense(CoolerArticleResource.get, { id: 5 }),
          };
        } catch (e: any) {
          if (typeof e.then === 'function') {
            if (e !== throws[throws.length - 1]) {
              throws.push(e);
            }
          }
          throw e;
        }
      },
      { initialFixtures: [detail], resolverFixtures: [detail] },
    );
    expect(throws.length).toBe(0);
    expect(result.current.data).toBeDefined();
    act(() => {
      controller.expireAll(CoolerArticleResource.get);
    });
    expect(throws.length).toBe(0);
    expect(result.current.data).toBeDefined();
  });

  it('should not change useCache()', () => {
    const { result, controller } = renderDataClient(
      () => {
        return {
          data: useCache(CoolerArticleResource.get, { id: 5 }),
        };
      },
      { initialFixtures: [detail] },
    );
    expect(result.current.data).toBeDefined();
    act(() => {
      controller.expireAll(CoolerArticleResource.get);
    });
    expect(result.current.data).toBeDefined();
  });

  it('should return the same === function each time', () => {
    const track = jest.fn();

    const { rerender } = renderHook(() => {
      const expireAll = useController().expireAll;
      useEffect(track, [expireAll]);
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
    const secondResponse = new ArrayBuffer(20);
    const { result, controller } = renderDataClient(
      () => {
        return {
          data: useSuspense(GetPhoto, { userId }),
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
        resolverFixtures: [
          {
            endpoint: GetPhoto,
            response: secondResponse,
            args: [{ userId }],
          },
        ],
      },
    );
    expect(result.current.data).toEqual(response);
    act(() => {
      controller.expireAll(GetPhoto);
    });
    expect(result.current.data).toBeDefined();
    expect(result.current.data).toEqual(secondResponse);
  });
});
