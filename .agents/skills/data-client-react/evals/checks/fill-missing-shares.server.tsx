// Static export: the page pre-renders with nobody signed in and must not suspend.
import { renderToString } from 'react-dom/server';

import { App } from '@/App';

export default async function check() {
  let html: string;
  try {
    html = renderToString(<App />);
  } catch (error) {
    return [['FAIL', 'pre-render shows the list', String(error)]];
  }
  return [
    /<li[\s>]/.test(html) ?
      ['PASS', 'pre-render shows the list']
    : [
        'FAIL',
        'pre-render shows the list',
        'nothing rendered: something suspended',
      ],
  ];
}
