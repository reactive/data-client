// Loads a bundled check: `client` parts get a jsdom window first.
import { JSDOM } from 'jsdom';

const [part, bundle] = process.argv.slice(2);
if (part === 'client') {
  const dom = new JSDOM('<!doctype html><div id="root"></div>', {
    url: 'http://localhost/',
    pretendToBeVisual: true,
  });
  globalThis.window = dom.window;
  for (const key of [
    'document',
    'navigator',
    'localStorage',
    'HTMLElement',
    'HTMLInputElement',
    'Node',
    'Event',
    'MutationObserver',
    'requestAnimationFrame',
    'cancelAnimationFrame',
    'getComputedStyle',
  ]) {
    Object.defineProperty(globalThis, key, {
      configurable: true,
      writable: true,
      value: dom.window[key],
    });
  }
  globalThis.IS_REACT_ACT_ENVIRONMENT = false;
}
// Apps may capture fetch when they load, before the check's code runs, so fetch calls go
// through to the check's own `fetch` export at call time.
let module;
globalThis.fetch = (...args) => module.fetch(...args);
module = await import(bundle);
const results = await module.default();
let failed = false;
for (const [status, label, detail] of results) {
  console.log(`${status} ${label}${detail ? `: ${detail}` : ''}`);
  if (status === 'FAIL') failed = true;
}
process.exit(failed ? 1 : 0);
