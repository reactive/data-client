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
const sent: { method: string; path: string; body?: string }[] = [];
let savedAt = 0;
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetch(input: string | Request, init?: RequestInit) {
  const request = new Request(input, init);
  const { pathname } = new URL(request.url);
  const body = request.method === 'GET' ? undefined : await request.text();
  sent.push({ method: request.method, path: pathname, body });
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
  const row = (title: string) =>
    rows().find(li => li.textContent?.includes(title))?.textContent ?? '';
  /** What the page shows outside the shelf list, button labels left out. */
  const page = () => {
    const copy = container.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('ul, button').forEach(element => element.remove());
    return copy.textContent ?? '';
  };
  const buttons = () => [...container.querySelectorAll('button')];

  await until(() => row('Night Ferry') !== '', 3000);
  buttons()
    .find(b => b.textContent?.includes('The Glass Orchard'))
    ?.click();
  await until(() => page().includes('254 pages'), 3000);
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
  expect(
    save?.method === 'PATCH' &&
      save.path === '/books/b2' &&
      /"status"\s*:\s*"finished"/.test(save.body ?? ''),
    'save sent',
    `sent ${JSON.stringify(save)} (want PATCH /books/b2 with status finished)`,
  );
  await sleep(400);
  expect(
    page().includes('finished'),
    'book page shows finished at once',
    `book page: "${page()}"`,
  );
  expect(
    row('The Glass Orchard').includes('finished'),
    'shelf shows finished at once',
    `shelf row: "${row('The Glass Orchard')}"`,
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
