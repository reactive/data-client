import { RestEndpoint } from '@data-client/rest';

export type ReadingStatus = 'queued' | 'reading' | 'finished';

/** A book on the user's shelf, as the shelf lists it. */
export interface ShelfBook {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly status: ReadingStatus;
}

/** A book with everything the book page shows. */
export interface BookDetail extends ShelfBook {
  readonly pages: number;
  readonly summary: string;
}

const urlPrefix = 'https://library.example.com';

/** Every book on the user's shelf. */
export const getShelf = new RestEndpoint({
  urlPrefix,
  path: '/shelf',
  process: (books: ShelfBook[]) => books,
});

/** One book. */
export const getBook = new RestEndpoint({
  urlPrefix,
  path: '/books/:id',
  process: (book: BookDetail) => book,
});
