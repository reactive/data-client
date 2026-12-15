import { useSuspense } from '@data-client/react';

import { getBook } from '@/resources/books';

export function BookPage({ id }: { id: string }) {
  const book = useSuspense(getBook, { id });
  return (
    <article className="book">
      <h1>{book.title}</h1>
      <p className="author">{book.author}</p>
      <p className="status">{book.status}</p>
      <p>
        {book.pages} pages. {book.summary}
      </p>
    </article>
  );
}
