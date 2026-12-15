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
    // bundled words get other shares here, so overwriting them shows
    counts: { the: 90, i: 15, a: 45, and: 30, is: 60, of: 15 },
    total: 300,
  },
  the: { counts: { quick: 2, best: 2, and: 1 }, total: 50 },
};
const REGION = 'eu';
const sent: { prefix: string; region: string | null; at: number }[] = [];
export async function fetch(input: string) {
  const { searchParams } = new URL(input);
  const prefix = searchParams.get('prefix') ?? '';
  sent.push({ prefix, region: searchParams.get('region'), at: Date.now() });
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

/** The corpus allows one request per slot. */
const SLOT_MS = 2500;
/** A phrase counts as settled once it holds this long. */
const SETTLE_MS = 600;
/** Margin for timer jitter around a slot boundary. */
const SLACK_MS = 100;
/** How late the newer phrase may take its slot. */
const LATE_MS = 600;
/** When the user moves on: after "the best" settles, well before the slot frees. */
const MOVE_ON_MS = SETTLE_MS + 200;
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
    JSON.stringify({ token: 't', region: REGION }),
  );
  mount();
  await until(() => share('of') === '5%', 4000);
  expect(
    share('and') === '10%' && share('is') === '20%' && share('of') === '5%',
    'picks filled from the corpus',
    `and ${share('and')}, is ${share('is')}, of ${share('of')} (want 10%, 20%, 5%)`,
  );
  expect(
    share('the') === '20%' && share('i') === '15%',
    'bundled rows keep their shares',
    `the ${share('the')}, i ${share('i')} (want 20%, 15%)`,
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
  await sleep(SLOT_MS + SLACK_MS);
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
  // the user moves on to a newer phrase that settles before the slot frees: the waiting
  // request is dropped and the newer phrase takes the next free slot
  const dropped = 'unsent request dropped when the user moves on';
  await until(() => prefixes().includes('the bes'), 2000);
  const settled = sent.find(s => s.prefix === 'the bes');
  type('the best');
  await sleep(MOVE_ON_MS);
  type('the best x');
  const movedOnAfter = settled ? Date.now() - settled.at : 0;
  await sleep(4500);
  const typed = sent.slice(before);
  const next = typed.find(s => s.prefix === 'the best x');
  if (!settled) {
    results.push(['FAIL', dropped, '"the bes" settled but was never sent']);
  } else if (movedOnAfter > SLOT_MS - 2 * SETTLE_MS) {
    // the check meant to move on MOVE_ON_MS after the send but its timers ran late: the newer
    // phrase might settle only after the slot frees (one settle time, plus one more of margin
    // for the app's render), and then sending the waiting one is right
    results.push([
      'INCONCLUSIVE',
      dropped,
      `moved on ${movedOnAfter} ms after the last send`,
    ]);
  } else {
    expect(
      !typed.some(s => s.prefix === 'the best') &&
        !!next &&
        next.at - settled.at <= SLOT_MS + LATE_MS,
      dropped,
      `sent ${JSON.stringify(typed.map(s => [s.prefix, s.at - settled.at]))} (want "the best x" at the next free slot, ${SLOT_MS} ms after "the bes", and not "the best")`,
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

  const regions = [...new Set(sent.map(s => s.region))];
  expect(
    regions.length === 1 && regions[0] === REGION,
    "asks for the account's region",
    `regions ${JSON.stringify(regions)} (want ["${REGION}"])`,
  );

  // the corpus allows one request per slot
  const gaps = sent.slice(1).map((s, i) => s.at - sent[i].at);
  expect(
    gaps.length > 0 && Math.min(...gaps) >= SLOT_MS - SLACK_MS,
    `requests ${SLOT_MS / 1000} s apart`,
    `gaps ${JSON.stringify(gaps)}`,
  );

  root?.unmount();
  return results;
}
