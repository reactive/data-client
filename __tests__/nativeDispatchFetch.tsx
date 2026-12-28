import { Controller } from '@data-client/core';
import { ControllerContext } from '@data-client/react';
import { render } from '@testing-library/react-native';
import React, { Suspense } from 'react';
import { Text } from 'react-native';

/**
 * Renders `Component` in React Native and expects it to dispatch one fetch,
 * matching the snapshot.
 *
 * The resolved value isn't checked: nock can't intercept native fetch, so
 * calling the endpoint would hit the network.
 */
export async function expectOneFetchDispatched(
  Component: React.FunctionComponent<any>,
) {
  const dispatch = jest.fn();
  const controller = new Controller({ dispatch });

  await render(
    <ControllerContext.Provider value={controller}>
      <Suspense fallback={<Text></Text>}>
        <Component />
      </Suspense>
    </ControllerContext.Provider>,
  );
  expect(dispatch).toHaveBeenCalledTimes(1);
  const action = dispatch.mock.calls[0][0];
  // these differ on every run
  const { fetchedAt, promise, ...meta } = action.meta;
  expect({ ...action, meta }).toMatchSnapshot();
}
