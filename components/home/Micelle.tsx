import type { CSSProperties } from 'react';

// The ring of molecules from the Synthia logo, drawn in vectors: red heads, gold twin tails,
// inside a gold ring. Motion is CSS only, so one data attribute pauses all of it.
const COUNT = 12;
const DUST = [[44, 120, 4], [558, 96, 3], [590, 330, 5], [520, 548, 3], [96, 520, 5], [26, 330, 3], [300, 14, 3], [430, 40, 2], [170, 590, 2], [120, 62, 2]];

export default function Micelle() {
  return (
    <svg viewBox="0 0 600 600" className="hm-micelle" aria-hidden>
      <defs>
        <radialGradient id="mc-head" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="color-mix(in srgb, var(--brand) 60%, var(--cream))" /><stop offset=".45" stopColor="var(--brand)" /><stop offset="1" stopColor="var(--brand-dark)" />
        </radialGradient>
        <linearGradient id="mc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent-text)" /><stop offset=".45" stopColor="color-mix(in srgb, var(--gold) 35%, var(--cream))" /><stop offset=".7" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--glow)" />
        </linearGradient>
        <radialGradient id="mc-core">
          <stop offset="0" stopColor="color-mix(in srgb, var(--gold) 35%, var(--cream))" stopOpacity=".95" /><stop offset=".35" stopColor="var(--glow)" stopOpacity=".45" /><stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className="mc-core" cx="300" cy="300" r="150" fill="url(#mc-core)" />
      <circle className="mc-orbit" cx="300" cy="300" r="292" fill="none" stroke="var(--glow)" strokeOpacity=".35" strokeDasharray="1 14" strokeWidth="2.5" strokeLinecap="round" />
      <circle className="mc-ring" cx="300" cy="300" r="262" fill="none" stroke="url(#mc-gold)" strokeWidth="13" pathLength="1" />

      <g className="mc-wheel">
        {Array.from({ length: COUNT }, (_, i) => (
          <g key={i} transform={`rotate(${(360 / COUNT) * i} 300 300)`}>
            <g className="mc-molecule" style={{ '--i': i } as CSSProperties}>
              <path className="mc-tail" d="M291 112q-11 14 0 28t0 28t0 28t2 28" />
              <path className="mc-tail mc-tail-b" d="M309 112q11 14 0 28t0 28t0 28t-2 28" />
              <circle cx="300" cy="90" r="27" fill="url(#mc-head)" />
            </g>
          </g>
        ))}
      </g>

      {DUST.map(([x, y, r], i) => <circle key={i} className="mc-dust" cx={x} cy={y} r={r} style={{ '--i': i } as CSSProperties} />)}
    </svg>
  );
}
