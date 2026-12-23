import type { Category } from '@/content/site';

const r2 = (v: number) => Math.round(v * 100) / 100;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Abstract artwork per category, drawn in code. No invented packs or labels. */
export default function Visual({ id }: { id: Category['id'] }) {
  return (
    <svg viewBox="0 0 600 450" aria-hidden className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="450" fill="#22090d" />
      {id === 'probiotics' && range(70).map((i) => {
        const a = i * 2.39996, R = 25 * Math.sqrt(i);
        return <rect key={i} x={-19} y={-7} width={38} height={14} rx={7} fill={i % 5 ? '#B3161D' : '#F3DF9A'} opacity={r2(1 - i / 110)}
          transform={`translate(${r2(300 + Math.cos(a) * R)} ${r2(225 + Math.sin(a) * R)}) rotate(${r2((a * 180) / Math.PI + 70)})`} />;
      })}
      {id === 'bio-inputs' && range(9).map((i) => {
        const x = 300 + (i - 4) * 62, bend = (i - 4) * 20;
        return (
          <g key={i} fill="none" stroke="#B8912F" strokeLinecap="round">
            <path d={`M300 0 C300 130 ${x - bend} 150 ${x} ${400 - Math.abs(i - 4) * 28}`} strokeWidth={r2(5 - Math.abs(i - 4) * 0.7)} />
            {range(4).map((k) => <circle key={k} cx={r2(300 + (x - 300) * (0.35 + k * 0.2))} cy={r2(130 + k * 62 - Math.abs(i - 4) * 9)} r={4 + ((i + k) % 3) * 3} fill="#DC2127" stroke="none" />)}
          </g>
        );
      })}
      {id === 'aquaculture' && (
        <>
          {range(11).map((i) => (
            <path key={i} d={`M-20 ${60 + i * 36} Q130 ${10 + i * 36} 280 ${60 + i * 36} T620 ${60 + i * 36}`} fill="none" stroke={i % 2 ? '#8f1a20' : '#B8912F'} strokeWidth={2} opacity={r2(0.35 + i / 18)} />
          ))}
          {range(28).map((i) => <circle key={i} cx={(i * 137) % 600} cy={(i * 89) % 450} r={5 + (i % 5) * 4} fill="none" stroke="#F3DF9A" strokeOpacity={0.55} strokeWidth={2} />)}
        </>
      )}
      {id === 'enzymes' && (
        <>
          <path d={`M${range(240).map((i) => { const t = i / 239; return `${r2(60 + t * 480 + 70 * Math.cos(t * 38))} ${r2(225 + 110 * Math.sin(t * 38) * Math.sin(t * Math.PI))}`; }).join(' L')}`}
            fill="none" stroke="#DC2127" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
          {range(22).map((i) => <path key={i} d="M0-11 10 6-10 6Z" fill="#F3DF9A" transform={`translate(${(i * 151) % 580 + 10} ${i % 2 ? 40 + (i * 7) % 60 : 370 + (i * 11) % 60}) rotate(${i * 49})`} />)}
        </>
      )}
    </svg>
  );
}
