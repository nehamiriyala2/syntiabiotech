// The logo's ring of twelve molecules, inline so each one can be animated (same geometry as synthia-logo.svg).
const C = 500;
const r2 = (v: number) => Math.round(v * 100) / 100;

function tail(side: number) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${r2(C + side * 17 + 8 * Math.sin(t * Math.PI * 7))} ${r2(C - 306 + t * 174)}`;
  });
  return `M${pts.join(' L')} L${C + side * 27} ${C - 108} L${C + side * 54} ${C - 124}`;
}

export default function Emblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 1000" className={className} aria-hidden>
      <circle data-ring cx={C} cy={C} r={478} fill="none" stroke="#B8912F" strokeWidth={30} />
      {Array.from({ length: 12 }, (_, k) => (
        <g key={k} transform={`rotate(${k * 30} ${C} ${C})`}>
          <g data-molecule>
            {[-1, 1].map((s) => (
              <path key={s} d={tail(s)} fill="none" stroke="#B8912F" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            ))}
            <circle cx={C} cy={C - 343} r={45} fill={k % 6 === 0 ? '#DC2127' : '#B3161D'} />
          </g>
        </g>
      ))}
    </svg>
  );
}
