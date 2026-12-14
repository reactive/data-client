import { AsyncBoundary, DataProvider } from '@data-client/react';
import { useState } from 'react';

import { NoteEditor } from './components/NoteEditor';
import { NoteList } from './components/NoteList';

export function App() {
  const [openId, setOpenId] = useState<string>();
  return (
    <DataProvider>
      <AsyncBoundary fallback={null}>
        <NoteList onOpen={setOpenId} />
        {openId && <NoteEditor key={openId} id={openId} />}
      </AsyncBoundary>
    </DataProvider>
  );
}
