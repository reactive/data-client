import { useState } from 'react';

import { NextWordList } from './NextWordList';

/** The phrase being built. */
export function Editor() {
  const [phrase, setPhrase] = useState<string[]>([]);
  return (
    <main>
      <input
        value={phrase.join(' ')}
        onChange={e =>
          setPhrase(e.currentTarget.value.split(' ').filter(Boolean))
        }
      />
      <NextWordList phrase={phrase} />
    </main>
  );
}
