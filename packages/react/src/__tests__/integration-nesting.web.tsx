import { CacheProvider } from '@data-client/react';
import { DataProvider as ExternalDataProvider } from '@data-client/react/redux';
import { coAuthored } from '__tests__/fixtures';
import {
  CoauthoredArticle,
  CoauthoredArticleResource,
  UserResource,
} from '__tests__/new';
import { jsonNock } from '__tests__/jsonNock';
import { silenceErrorEvents } from '__tests__/utils';
import nock from 'nock';

import { makeRenderDataClient, act } from '../../../test';
import { useCache, useSuspense, useController } from '../hooks';

silenceErrorEvents();

describe.each([
  ['CacheProvider', CacheProvider],
  ['ExternalDataProvider', ExternalDataProvider],
] as const)(`%s`, (_, makeProvider) => {
  // TODO: add nested resource test case that has multiple partials to test merge functionality

  let renderDataClient: ReturnType<typeof makeRenderDataClient>;
  let mynock: nock.Scope;

  beforeEach(() => {
    jsonNock()
      .persist()
      .options(/.*/)
      .reply(200)
      .get(`/article-cooler/${coAuthored.id}`)
      .reply(200, coAuthored)
      .delete(`/article-cooler/${coAuthored.id}`)
      .reply(204, '')
      .delete(`/user/51`)
      .reply(204, '')
      .put(`/user/42`)
      .reply(200, (uri, body: any) => ({ id: 42, ...body }));

    mynock = jsonNock();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  beforeEach(() => {
    renderDataClient = makeRenderDataClient(makeProvider);
  });

  it('should update nested lists inside entities', async () => {
    const expectedUser = coAuthored.coAuthors[0];
    const { result, waitForNextUpdate } = renderDataClient(() => {
      return {
        article: useSuspense(CoauthoredArticleResource.get, {
          id: coAuthored.id,
        }),
        user: useCache(UserResource.get, { id: 42 }),
        controller: useController(),
      };
    });
    expect(result.current).toBeUndefined();
    await waitForNextUpdate();
    expect(result.current.article instanceof CoauthoredArticle).toBe(true);
    expect(result.current.article.title).toBe(coAuthored.title);
    expect(result.current.article.coAuthors.length).toBe(2);
    expect(result.current.article.coAuthors[0].email).toBe(expectedUser.email);
    // now check updates
    await act(async () => {
      await result.current.controller.fetch(
        UserResource.update,
        { id: expectedUser.id },
        {
          id: 42,
          username: 'charles',
          email: 'new-email@gmail.com',
        },
      );
    });
    expect(result.current.article.coAuthors[0].email).toBe(
      'new-email@gmail.com',
    );
    // global referntial equality maintained
    expect(result.current.article.coAuthors[0]).toBe(result.current.user);
    // now check deletes
    await act(async () => {
      await result.current.controller.fetch(UserResource.delete, { id: 51 });
    });
    expect(result.current.article.coAuthors.length).toBe(1);
  });
});
