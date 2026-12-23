/** A section heading whose words rise into place; words in *asterisks* are set in gold italic and underlined. */
export default function Heading({ id, text }: { id: string; text: string }) {
  return (
    <h2 id={id} className="hm-display hm-words" data-reveal="words">
      {text.split(' ').map((raw, i) => {
        const gold = raw.startsWith('*');
        const word = raw.replaceAll('*', '');
        return (
          <span key={i}>
            <span className="hm-w"><span data-w>{gold ? <em data-line>{word}</em> : word}</span></span>{' '}
          </span>
        );
      })}
    </h2>
  );
}
