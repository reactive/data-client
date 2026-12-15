import { All, Entity, Query, resource } from '@data-client/rest';

/** A note the user wrote. */
export class Note extends Entity {
  id = '';
  title = '';
  body = '';
  tags: string[] = [];
  static key = 'Note';
}

export const NoteResource = resource({
  urlPrefix: 'https://notes.example.com',
  path: '/notes/:id',
  schema: Note,
});

/** Every tag a loaded note uses, sorted. */
export const tagsInUse = new Query(new All(Note), notes =>
  [...new Set(notes.flatMap(note => note.tags))].sort(),
);
