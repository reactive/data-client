/** How a note looks wherever it is shown. */
export function NoteCard({
  title,
  body,
  tags,
}: {
  title: string;
  body: string;
  tags: readonly string[];
}) {
  return (
    <article className="note-card">
      <h2>{title || 'Untitled'}</h2>
      <p>{body}</p>
      <ul className="tags">
        {tags.map(tag => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  );
}
