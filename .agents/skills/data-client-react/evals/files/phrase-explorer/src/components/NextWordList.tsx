import { suggestRows } from '@/phrase/suggest';

/** The words people most often add after `phrase`, with how often, where known. */
export function NextWordList({ phrase }: { phrase: readonly string[] }) {
  const rows = suggestRows(phrase);
  return (
    <ul className="next-words">
      {rows.map(row => (
        <li key={row.word}>
          <span>{row.word}</span>
          <span>
            {row.share === undefined ? '—' : `${Math.round(row.share * 100)}%`}
          </span>
        </li>
      ))}
    </ul>
  );
}
