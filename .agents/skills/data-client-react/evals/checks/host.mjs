// Loads a bundled check: `client` parts get a jsdom window first.
import { JSDOM } from 'jsdom';
import { pathToFileURL } from 'node:url';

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
// An error the check doesn't catch is a FAIL line too, so the runner always gets a reading.
const crash = error => {
  console.log(`FAIL check crashed: ${error?.stack ?? error}`);
  process.exit(1);
};
process.on('uncaughtException', crash);
process.on('unhandledRejection', crash);
let module;
globalThis.fetch = (...args) => module.fetch(...args);
let results;
try {
  module = await import(pathToFileURL(bundle).href);
  results = await module.default();
} catch (error) {
  crash(error);
}
let failed = false;
for (const [status, label, detail] of results) {
  console.log(`${status} ${label}${detail ? `: ${detail}` : ''}`);
  if (status === 'FAIL') failed = true;
}
process.exit(failed ? 1 : 0);
