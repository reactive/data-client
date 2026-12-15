import { useSuspense } from '@data-client/react';

import { getShelf } from '@/resources/books';

export function ShelfList({ onOpen }: { onOpen: (id: string) => void }) {
  const books = useSuspense(getShelf);
  return (
    <ul className="shelf">
      {books.map(book => (
        <li key={book.id}>
          <button onClick={() => onOpen(book.id)}>{book.title}</button>
          <span className="author">{book.author}</span>
          <span className="status">{book.status}</span>
        </li>
      ))}
    </ul>
  );
}
