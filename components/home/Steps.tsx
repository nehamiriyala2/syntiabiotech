// "How Bacillus works": four flat SVG graphics. A simplified illustration of one research area.
const r = (v: number) => Math.round(v * 10) / 10;

function Molecule({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) {
  return (
    <g transform={`translate(${r(x)} ${r(y)}) rotate(${r(a)}) scale(${s})`}>
      <path d="M-3 5q-4 5 0 10t0 10M3 5q4 5 0 10t0 10" fill="none" stroke="#B8912F" strokeWidth="2" />
      <circle r="6" fill="#B3161D" />
    </g>
  );
}

function Micelle({ cx, cy, radius, n, s }: { cx: number; cy: number; radius: number; n: number; s: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={radius * 0.55} fill="#C99A2E" />
      {Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n;
        return <Molecule key={i} x={cx + radius * Math.cos(a)} y={cy + radius * Math.sin(a)} a={(a * 180) / Math.PI + 90} s={s} />;
      })}
    </>
  );
}

const surface = <rect x="10" y="132" width="220" height="6" rx="3" fill="#4A0D12" />;
const oil = (
  <>
    <path d="M50 132c6-22 34-18 50-30s40-4 48 10 34 6 36 20z" fill="#C99A2E" />
    <path d="M84 110q18-12 34-6" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
);

const STEPS = [
  { title: 'Oil clings', text: 'Oil spreads over a surface and stays there.', art: <>{surface}{oil}</> },
  {
    title: 'Bacillus at work', text: 'Some Bacillus strains make biosurfactants.',
    art: (
      <>
        {surface}{oil}
        {[[28, 24, 18], [150, 18, -24], [108, 52, 8]].map(([x, y, a]) => (
          <rect key={x} x={x} y={y} width="46" height="18" rx="9" fill="#C4766A" transform={`rotate(${a} ${x + 23} ${y + 9})`} />
        ))}
        {[[84, 58, 20], [68, 84, -30], [160, 62, 40], [184, 88, -10], [132, 82, 5]].map(([x, y, a]) => <Molecule key={x} x={x} y={y} a={a} s={0.8} />)}
      </>
    ),
  },
  { title: 'Micelles form', text: 'Tails turn into the oil and heads face the water.', art: <Micelle cx={120} cy={72} radius={48} n={14} s={1} /> },
  {
    title: 'Droplets lift', text: 'The oil breaks into small droplets.',
    art: (
      <>
        {surface}
        <Micelle cx={62} cy={62} radius={30} n={10} s={0.7} />
        <Micelle cx={150} cy={38} radius={24} n={9} s={0.6} />
        <Micelle cx={184} cy={94} radius={20} n={8} s={0.55} />
      </>
    ),
  },
];

export default function Steps() {
  return (
    <ol className="cards cards-4">
      {STEPS.map((s, i) => (
        <li key={s.title} className="card pad" data-reveal="up">
          <svg viewBox="0 0 240 144" role="img" aria-label={s.title} className="step-art">{s.art}</svg>
          <span className="num">0{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
