import { AsyncBoundary, DataProvider } from '@data-client/react';

import { Editor } from './components/Editor';

export function App() {
  return (
    <DataProvider>
      <AsyncBoundary fallback={null}>
        <Editor />
      </AsyncBoundary>
    </DataProvider>
  );
}
