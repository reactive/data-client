import { AsyncBoundary, DataProvider } from '@data-client/react';
import { useState } from 'react';

import { BookPage } from './components/BookPage';
import { ShelfList } from './components/ShelfList';

export function App() {
  const [openId, setOpenId] = useState<string>();
  return (
    <DataProvider>
      <AsyncBoundary fallback={null}>
        <ShelfList onOpen={setOpenId} />
      </AsyncBoundary>
      {openId && (
        <AsyncBoundary fallback={null}>
          <BookPage key={openId} id={openId} />
        </AsyncBoundary>
      )}
    </DataProvider>
  );
}
