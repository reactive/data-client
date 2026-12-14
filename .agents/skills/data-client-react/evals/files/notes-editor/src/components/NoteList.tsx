import { useSuspense } from '@data-client/react';

import { NoteResource } from '@/resources/note';

import { NoteCard } from './NoteCard';

export function NoteList({ onOpen }: { onOpen: (id: string) => void }) {
  const notes = useSuspense(NoteResource.getList);
  return (
    <ul className="notes">
      {notes.map(note => (
        <li key={note.id}>
          <button onClick={() => onOpen(note.id)}>
            <NoteCard title={note.title} body={note.body} tags={note.tags} />
          </button>
        </li>
      ))}
    </ul>
  );
}
