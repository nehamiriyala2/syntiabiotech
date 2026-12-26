// plain line icons, one for each kind of list; motion/Cinema draws them and their underline in
const ICONS = {
  benefit: 'M5 12.5l4.5 4.5L19 7',
  step: 'M5 12h13M13 6l6 6-6 6',
  why: 'M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4-4.9-2.8-4.9 2.8 1.1-5.4-4-3.7 5.4-.6z',
};

export default function Points({ items, icon }: { items: string[]; icon: keyof typeof ICONS }) {
  return (
    <ul className="draws">
      {items.map((t) => (
        <li key={t}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[icon]} pathLength="1" /></svg>
          <span>{t}</span>
          <i aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
