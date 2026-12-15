import { Entity, resource } from '@data-client/rest';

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
