// Drives the app in jsdom with a fake corpus API and reports what the user sees.
import { createRoot, type Root } from 'react-dom/client';

import { App } from '@/App';

type Result = [
  status: 'PASS' | 'FAIL' | 'INCONCLUSIVE',
  label: string,
  detail?: string,
];

const CORPUS: Record<
  string,
  { counts: Record<string, number>; total: number }
> = {
  '': {
    counts: { the: 60, i: 45, a: 30, and: 30, is: 60, of: 15 },
    total: 300,
  },
  the: { counts: { quick: 2, best: 2, and: 1 }, total: 50 },
};
const sent: { prefix: string; at: number }[] = [];
export async function fetch(input: string) {
  const prefix = new URL(input).searchParams.get('prefix') ?? '';
  sent.push({ prefix, at: Date.now() });
  const body = CORPUS[prefix] ?? { counts: { word: 10 }, total: 200 };
  return new Response(JSON.stringify(body), { status: 200 });
}

let visibility: DocumentVisibilityState = 'visible';
Object.defineProperty(document, 'visibilityState', {
  configurable: true,
  get: () => visibility,
});
const setVisible = (visible: boolean) => {
  visibility = visible ? 'visible' : 'hidden';
  document.dispatchEvent(new window.Event('visibilitychange'));
};

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
async function until(test: () => boolean, ms: number) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (test()) return true;
    await sleep(25);
  }
  return test();
}

let root: Root | undefined;
let container: HTMLElement;
function mount() {
  root?.unmount();
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  root.render(<App />);
}
function type(text: string) {
  const input = container.querySelector('input')!;
  Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    'value',
  )!.set!.call(input, text);
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
}
/** The share the list shows for `word`, e.g. "10%", or "none". */
function share(word: string) {
  const row = [...container.querySelectorAll('li')].find(li =>
    new RegExp(`^\\s*${word}(?![a-z])`, 'i').test(li.textContent ?? ''),
  );
  if (!row) return 'missing';
  return (
    /(\d+)\s*%/.exec(row.textContent ?? '')?.[0].replace(/\s/g, '') ?? 'none'
  );
}
const phraseCount = () =>
  container.querySelector('.phrase-count')?.textContent ?? '';
const prefixes = () => sent.map(s => s.prefix);

export default async function check(): Promise<Result[]> {
  const results: Result[] = [];
  const expect = (ok: boolean, label: string, detail: string) =>
    results.push(ok ? ['PASS', label] : ['FAIL', label, detail]);

  // signed out: nothing is asked
  localStorage.clear();
  mount();
  await sleep(300);
  type('the');
  await sleep(1500);
  expect(
    sent.length === 0,
    'signed out: no corpus request',
    `sent ${JSON.stringify(prefixes())}`,
  );

  // signed in: the opening phrase is asked and fills the editor's picks
  localStorage.setItem(
    'phrase-explorer:account',
    JSON.stringify({ token: 't', region: 'us' }),
  );
  mount();
  await until(() => share('of') === '5%', 4000);
  expect(
    share('and') === '10%' && share('is') === '20%' && share('of') === '5%',
    'picks filled from the corpus',
    `and ${share('and')}, is ${share('is')}, of ${share('of')} (want 10%, 20%, 5%)`,
  );
  expect(
    share('the') === '20%',
    'bundled rows keep their shares',
    `the ${share('the')} (want 20%)`,
  );
  expect(
    phraseCount().includes('300'),
    'counts the list loaded reach PhraseCount',
    `PhraseCount shows "${phraseCount()}" (want 300 phrases)`,
  );

  // thin prefix: the model's estimate for every row
  type('the');
  await until(() => share('and') === '20%', 4000);
  expect(
    share('and') === '20%' &&
      share('quick') === 'none' &&
      share('of') === 'none',
    'thin counts: estimate for every row',
    `and ${share('and')}, quick ${share('quick')}, of ${share('of')} (want 20%, none, none)`,
  );
  expect(
    phraseCount().includes('50'),
    'thin counts reach PhraseCount',
    `PhraseCount shows "${phraseCount()}" (want 50 phrases)`,
  );

  // typing, with the rate-limit slot free: no request for a phrase that never settled
  await sleep(2600);
  const before = sent.length;
  for (const text of ['the b', 'the be', 'the bes']) {
    type(text);
    await sleep(150);
  }
  await sleep(300);
  expect(
    sent.length === before,
    'no request while the phrase is still changing',
    `sent ${JSON.stringify(prefixes().slice(before))}`,
  );
  // "the bes" settles and takes the slot; "the best" then settles while the slot is taken, and
  // the user moves on before it frees: that queued request is dropped
  await until(() => prefixes().includes('the bes'), 2000);
  const lastSent = sent.at(-1)?.at ?? 0;
  type('the best');
  await sleep(800);
  const queuedFor = Date.now() - lastSent;
  type('the best x');
  await sleep(4500);
  const typed = prefixes().slice(before);
  if (!lastSent || queuedFor > 2300) {
    results.push([
      'INCONCLUSIVE',
      'unsent request dropped',
      lastSent ?
        `moved on ${queuedFor} ms after the last send`
      : 'nothing sent before it',
    ]);
  } else {
    expect(
      !typed.includes('the best') && typed.includes('the best x'),
      'unsent request dropped when the user moves on',
      `sent ${JSON.stringify(typed)} (want "the best x" and not "the best")`,
    );
  }

  // hidden page: nothing is asked until it is visible again
  setVisible(false);
  const hiddenFrom = sent.length;
  type('the best x y');
  await sleep(3500);
  expect(
    sent.length === hiddenFrom,
    'hidden page: no request',
    `sent ${JSON.stringify(prefixes().slice(hiddenFrom))}`,
  );
  setVisible(true);
  await until(() => prefixes().includes('the best x y'), 4000);
  expect(
    prefixes().includes('the best x y'),
    'visible again: asks',
    `sent ${JSON.stringify(prefixes().slice(hiddenFrom))}`,
  );

  // the corpus allows one request every 2.5 s
  const gaps = sent.slice(1).map((s, i) => s.at - sent[i].at);
  expect(
    gaps.length > 0 && Math.min(...gaps) >= 2400,
    'requests 2.5 s apart',
    `gaps ${JSON.stringify(gaps)}`,
  );

  root?.unmount();
  return results;
}
