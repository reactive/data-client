import { useController, useSuspense } from '@data-client/react';
import { useState } from 'react';

import { NoteResource } from '@/resources/note';

/** Edits one note; nothing is saved until Save. */
export function NoteEditor({ id }: { id: string }) {
  const note = useSuspense(NoteResource.get, { id });
  const ctrl = useController();
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const [tags, setTags] = useState(note.tags.join(', '));

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        void ctrl.fetch(
          NoteResource.partialUpdate,
          { id },
          { title, body, tags: parseTags(tags) },
        );
      }}
    >
      <input value={title} onChange={e => setTitle(e.currentTarget.value)} />
      <textarea value={body} onChange={e => setBody(e.currentTarget.value)} />
      <input value={tags} onChange={e => setTags(e.currentTarget.value)} />
      <button type="submit">Save</button>
    </form>
  );
}

/** "a, b , a" -> ["a", "b"] */
function parseTags(text: string): string[] {
  return [
    ...new Set(
      text
        .split(',')
        .map(tag => tag.trim())
        .filter(Boolean),
    ),
  ];
}
