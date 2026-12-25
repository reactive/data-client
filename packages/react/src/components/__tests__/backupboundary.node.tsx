import React from 'react';
import { renderToString } from 'react-dom/server';
import { legacyReact } from '__tests__/reactVersion';

import BackupLoading from '../BackupLoading';
import UniversalSuspense from '../UniversalSuspense';

describe('<BackupBoundary />', () => {
  let warnspy: jest.Spied<any>;
  beforeEach(() => {
    warnspy = jest.spyOn(global.console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    warnspy.mockRestore();
  });

  it('should warn users about missing Suspense', () => {
    const tree = (
      <UniversalSuspense fallback={<BackupLoading />}>
        <div>hi</div>
      </UniversalSuspense>
    );
    const msg = renderToString(tree);

    if (legacyReact) {
      expect(msg).toBeDefined();
      expect(msg).toMatchInlineSnapshot(`"<div data-reactroot="">hi</div>"`);
    } else {
      expect(msg).toMatchInlineSnapshot(`"<!--$--><div>hi</div><!--/$-->"`);
    }
  });
});
