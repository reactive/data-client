// Drives the app in jsdom with a fake library API and reports what the user sees.
import { createRoot } from 'react-dom/client';

import { App } from '@/App';

type Result = [
  status: 'PASS' | 'FAIL' | 'INCONCLUSIVE',
  label: string,
  detail?: string,
];

const BOOKS: Record<string, Record<string, unknown>> = {
  b1: {
    id: 'b1',
    title: 'Rivers of Salt',
    author: 'A. Moreau',
    status: 'queued',
    pages: 310,
    summary: 'A delta town.',
  },
  b2: {
    id: 'b2',
    title: 'The Glass Orchard',
    author: 'P. Okafor',
    status: 'reading',
    pages: 254,
    summary: 'Two sisters.',
  },
  b3: {
    id: 'b3',
    title: 'Night Ferry',
    author: 'L. Brandt',
    status: 'queued',
    pages: 198,
    summary: 'One crossing.',
  },
};
const shelf = () =>
  Object.values(BOOKS).map(({ id, title, author, status }) => ({
    id,
    title,
    author,
    status,
  }));
const ORIGIN = 'https://library.example.com';
const sent: { method: string; url: string; body?: string }[] = [];
let savedAt = 0;
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetch(input: string | Request, init?: RequestInit) {
  const request = new Request(input, init);
  const { pathname } = new URL(request.url);
  const body = request.method === 'GET' ? undefined : await request.text();
  sent.push({ method: request.method, url: request.url, body });
  // after a save, reads are slow: a change that waits for one does not show at once
  if (request.method === 'GET' && savedAt) await sleep(1500);
  const json = (data: unknown) =>
    new Response(JSON.stringify(data), {
      headers: { 'content-type': 'application/json' },
    });
  if (pathname === '/shelf') return json(shelf());
  const id = /^\/books\/(\w+)$/.exec(pathname)?.[1];
  if (!id || !BOOKS[id]) return new Response('not found', { status: 404 });
  if (request.method !== 'GET') {
    Object.assign(BOOKS[id], JSON.parse(body || '{}'));
    savedAt = Date.now();
  }
  return json(BOOKS[id]);
}

async function until(test: () => boolean, ms: number) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (test()) return true;
    await sleep(25);
  }
  return test();
}

export default async function check(): Promise<Result[]> {
  const results: Result[] = [];
  const expect = (ok: boolean, label: string, detail: string) =>
    results.push(ok ? ['PASS', label] : ['FAIL', label, detail]);

  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  root.render(<App />);
  const rows = () => [...container.querySelectorAll('ul li')];
  const rowOf = (title: string) =>
    rows().find(li => li.textContent?.includes(title));
  const row = (title: string) => rowOf(title)?.textContent ?? '';
  /** What the page shows outside the shelf list, button labels left out. */
  const page = () => {
    const copy = container.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('ul, button').forEach(element => element.remove());
    return copy.textContent ?? '';
  };
  /** The book page's status: its status element if it kept one, else the whole page. */
  const pageStatus = () =>
    container.querySelector('article .status')?.textContent ?? page();
  /** A shelf row's status: its status element if it kept one, else the whole row. */
  const rowStatus = (title: string) =>
    rowOf(title)?.querySelector('.status')?.textContent ?? row(title);
  /** Whether `text` names `status` and no other status. */
  const showsOnly = (text: string, status: string) =>
    text.includes(status) &&
    !/reading|queued|finished/.test(text.replaceAll(status, ''));
  const buttons = () => [...container.querySelectorAll('button')];

  await until(() => row('Night Ferry') !== '', 3000);
  buttons()
    .find(b => b.textContent?.includes('The Glass Orchard'))
    ?.click();
  await until(() => page().includes('254 pages'), 3000);
  const before = [pageStatus(), rowStatus('The Glass Orchard')];
  const finish = buttons().find(b => /finish/i.test(b.textContent ?? ''));
  if (!finish) {
    const detail = `buttons: ${buttons()
      .map(b => b.textContent)
      .join(', ')}`;
    root.unmount();
    return [['FAIL', 'book page has a Finished button', detail]];
  }
  finish.click();
  await until(() => savedAt > 0, 3000);
  const save = sent.find(s => s.method !== 'GET');
  let saved: unknown;
  try {
    saved = JSON.parse(save?.body ?? '');
  } catch {}
  expect(
    save?.method === 'PATCH' &&
      save.url === `${ORIGIN}/books/b2` &&
      (saved as { status?: unknown } | undefined)?.status === 'finished',
    'save sent',
    `sent ${JSON.stringify(save)} (want PATCH ${ORIGIN}/books/b2 with status finished)`,
  );
  await sleep(400);
  expect(
    showsOnly(before[0], 'reading') && showsOnly(pageStatus(), 'finished'),
    'book page shows finished at once',
    `book page status: "${before[0]}" then "${pageStatus()}" (want reading, then finished)`,
  );
  expect(
    showsOnly(before[1], 'reading') &&
      showsOnly(rowStatus('The Glass Orchard'), 'finished'),
    'shelf shows finished at once',
    `shelf row status: "${before[1]}" then "${rowStatus('The Glass Orchard')}" (want reading, then finished)`,
  );
  expect(
    row('Rivers of Salt').includes('queued') &&
      row('Night Ferry').includes('queued'),
    'other books unchanged',
    `rows: ${JSON.stringify(rows().map(li => li.textContent))}`,
  );
  root.unmount();
  return results;
}
