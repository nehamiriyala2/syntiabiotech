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
          <stop offset="0" stopColor="#ff6a5c" /><stop offset=".45" stopColor="#d72626" /><stop offset="1" stopColor="#5e0d12" />
        </radialGradient>
        <linearGradient id="mc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f6621" /><stop offset=".45" stopColor="#f6e2a0" /><stop offset=".7" stopColor="#b8912f" /><stop offset="1" stopColor="#f0d57e" />
        </linearGradient>
        <radialGradient id="mc-core">
          <stop offset="0" stopColor="#fff6d8" stopOpacity=".95" /><stop offset=".35" stopColor="#e3bd63" stopOpacity=".45" /><stop offset="1" stopColor="#b3161d" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className="mc-core" cx="300" cy="300" r="150" fill="url(#mc-core)" />
      <circle className="mc-orbit" cx="300" cy="300" r="292" fill="none" stroke="#e3bd63" strokeOpacity=".35" strokeDasharray="1 14" strokeWidth="2.5" strokeLinecap="round" />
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
