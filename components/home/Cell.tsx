// A drawn Bacillus cell: a rod with a wall, flagella all round and, optionally, an endospore.
// Position and size come from the surrounding <g>. Colours come from CSS.
export default function Cell({ spore, flagella = true }: { spore?: 'central' | 'end'; flagella?: boolean }) {
  return (
    <g className="hm-cell">
      {flagella && (
        <g className="hm-flagella" fill="none" strokeWidth="1.6" strokeLinecap="round">
          <path d="M-52 -4q-14 -10 -24 0t-24 -2t-22 4" />
          <path d="M52 6q14 10 24 0t24 2t22 -4" />
          <path d="M-24 -19q-8 -14 2 -22t-2 -22" />
          <path d="M20 19q10 12 0 22t4 22" />
          <path d="M28 -19q10 -12 4 -22t10 -18" />
          <path d="M-30 19q-10 12 -2 22t-10 18" />
        </g>
      )}
      <rect className="hm-wall" x="-54" y="-20" width="108" height="40" rx="20" />
      <rect className="hm-plasm" x="-48" y="-14" width="96" height="28" rx="14" />
      {[[-30, -4], [-18, 6], [-4, -6], [12, 5], [26, -3], [36, 4]].map(([x, y]) => <circle key={x} className="hm-grain" cx={x} cy={y} r="2.4" />)}
      <path className="hm-shine" d="M-42 -13q42 -6 84 0" fill="none" strokeWidth="2.5" strokeLinecap="round" />
      {spore && <ellipse className="hm-spore" cx={spore === 'end' ? 32 : 4} cy="0" rx="15" ry="11" />}
    </g>
  );
}
