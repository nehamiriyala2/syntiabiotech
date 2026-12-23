/** A paragraph's words as separate spans, so the scroll reveal can bring them in one after another. */
export default function Words({ text }: { text: string }) {
  return text.split(' ').map((word, i) => (
    <span key={i}><span className="hm-word-in" data-w>{word}</span>{' '}</span>
  ));
}
