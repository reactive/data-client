import { fireEvent, screen } from '@testing-library/react';

/** The Store panel's top level. Counts one in a hidden tab too, so it's for
 * tests that stay on the Store tab */
export const top = () =>
  document.querySelector<HTMLElement>('[data-level]:not([data-covered])')!;
/** The Store panel's top level, skipping any in a hidden tab */
export const visibleTop = () =>
  [...document.querySelectorAll<HTMLElement>('[data-level]')].find(
    el => !el.closest('[hidden]') && !el.hasAttribute('data-covered'),
  )!;
/** The top level's breadcrumbs, separators included */
export const crumbs = () =>
  [...top().querySelectorAll('nav > *')].map(el => el.textContent);
/** A key, where the focus is */
export const press = (key: string) =>
  fireEvent.keyDown(document.activeElement ?? top(), { key });
/** The scrubber on top: ‹ › and the one lane, with the moment's action */
export const scrubber = () => screen.getByRole('group', { name: /^Scrubber/ });
