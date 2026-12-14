import { useMemo, useState } from 'react';

import { NextWordList } from './NextWordList';

/** The phrase being built. */
export function Editor() {
  const [text, setText] = useState('');
  const phrase = useMemo(() => text.split(' ').filter(Boolean), [text]);
  return (
    <main>
      <input value={text} onChange={e => setText(e.currentTarget.value)} />
      <NextWordList phrase={phrase} />
    </main>
  );
}
