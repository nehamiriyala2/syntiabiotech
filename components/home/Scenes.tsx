import type { CSSProperties, ReactNode } from 'react';

// Four drawings for "How Bacillus works". Illustrative, not to scale.
// Surfactin-type molecules are drawn as a ring of seven beads (water-loving head) with one fatty tail (oil-loving).

const r = (v: number) => Math.round(v * 10) / 10; // same digits on server and browser
const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const vars = (o: Record<string, string | number>) => o as CSSProperties;

export function Defs() {
  const stops = (list: [number, string, number?][]) => list.map(([o, c, a]) => <stop key={o} offset={o} style={{ stopColor: c, stopOpacity: a ?? 1 }} />);
  return (
    <svg width="0" height="0" aria-hidden className="bw-defs">
      <defs>
        <linearGradient id="bw-air" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#3a1019'], [1, '#7a2733']])}</linearGradient>
        <linearGradient id="bw-water" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#80303b'], [0.45, '#641c28'], [1, '#3a1019']])}</linearGradient>
        <linearGradient id="bw-oil" x1="0" y1="0" x2="1" y2="1">{stops([[0, '#fbe9a9'], [0.3, '#dcb858'], [0.6, '#c7a34a'], [1, '#7a5a16']])}</linearGradient>
        <linearGradient id="bw-oil-deep" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#8a6718'], [0.75, '#c7a34a'], [1, '#ecd27f']])}</linearGradient>
        <radialGradient id="bw-drop" cx="35%" cy="30%" r="75%">{stops([[0, '#fff3bf'], [0.35, '#e0bd5c'], [0.8, '#a98427'], [1, '#6f5213']])}</radialGradient>
        <radialGradient id="bw-bead" cx="35%" cy="30%" r="75%">{stops([[0, '#fffdf6'], [0.55, '#eaa9a0'], [1, '#9c2f37']])}</radialGradient>
        <linearGradient id="bw-wall" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#fdeede'], [0.45, '#d99a8a'], [1, '#7c2a30']])}</linearGradient>
        <linearGradient id="bw-plasm" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#b4565a'], [1, '#5d121c']])}</linearGradient>
        <radialGradient id="bw-glow" cx="50%" cy="50%" r="50%">{stops([[0, '#f3d57e', 0.55], [1, '#f3d57e', 0]])}</radialGradient>
        <linearGradient id="bw-sheen" x1="0" y1="0" x2="1" y2="0">{stops([[0, '#fffaf0', 0], [0.5, '#fffaf0', 0.75], [1, '#fffaf0', 0]])}</linearGradient>
      </defs>
    </svg>
  );
}

/** One biosurfactant molecule: head at 0,0 and the tail running downwards. */
const Molecule = () => (
  <g className="bw-mol">
    <path className="bw-tail" d="M0 10l4 6l-8 6l8 6l-8 6l8 6l-4 5" />
    {Array.from({ length: 7 }, (_, i) => {
      const a = (i / 7) * Math.PI * 2;
      return <circle key={i} cx={r(Math.cos(a) * 8)} cy={r(Math.sin(a) * 8)} r="4.3" fill="url(#bw-bead)" />;
    })}
  </g>
);

/** A Bacillus cell: rod, wall and membrane, nucleoid, ribosomes, flagella all round; it may hold a spore or be dividing. */
function Bacillus({ spore, dividing }: { spore?: boolean; dividing?: boolean }) {
  return (
    <g>
      <g className="bw-flagella">
        {[
          'M-84 -6c-20 -18 -26 14 -46 -2s-24 8 -44 -4', 'M84 8c20 18 26 -14 46 2s24 -8 44 4', 'M-46 -27c-4 -22 -26 -12 -26 -34s-22 -16 -24 -34',
          'M4 -29c14 -18 -10 -26 4 -44s-4 -26 10 -40', 'M50 -27c18 -10 8 -32 28 -34s14 -22 34 -24', 'M-40 27c4 22 -20 20 -16 40s-20 20 -16 38',
          'M16 29c-12 18 12 24 0 42s8 26 -4 40', 'M60 25c6 22 28 10 30 32s24 12 28 30',
        ].map((d, i) => <path key={d} d={d} style={{ animationDelay: `${i * -0.23}s` }} />)}
      </g>
      <rect x="-86" y="-30" width="172" height="60" rx="30" fill="url(#bw-wall)" stroke="#fdeede" strokeWidth="1.5" />
      <rect x="-79" y="-23" width="158" height="46" rx="23" fill="url(#bw-plasm)" stroke="#f3cfc0" strokeWidth="1.2" />
      {/* the folded chromosome */}
      <path className="bw-dna" d="M-52 2c6 -20 22 4 14 8s-20 -14 2 -16s10 26 26 16s-12 -28 10 -22s2 28 20 20s-4 -24 14 -18" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={r(-66 + rand(i, 1) * 132)} cy={r(-16 + rand(i, 2) * 32)} r={r(1.1 + rand(i, 3))} fill="#fbe3c8" opacity=".75" />)}
      {spore && (
        <g transform="translate(46 0)">
          <ellipse rx="23" ry="18" fill="#f0d79a" /><ellipse rx="17" ry="13" fill="#c7a34a" stroke="#fffaf0" strokeWidth="1.5" /><ellipse rx="9" ry="7" fill="#7b2a31" />
        </g>
      )}
      {dividing && <path d="M0 -29q-7 29 0 58M6 -29q7 29 0 58" fill="none" stroke="#fdeede" strokeWidth="2.5" />}
      <path d="M-62 -21q62 -9 124 0" fill="none" stroke="#fffdf6" strokeWidth="3" strokeLinecap="round" opacity=".75" />
    </g>
  );
}

const Water = ({ y = 0 }) => <rect x="0" y={y} width="800" height={600 - y} fill="url(#bw-water)" />;

const Label = ({ x, y, line, anchor = 'start', children }: { x: number; y: number; line?: string; anchor?: 'start' | 'middle' | 'end'; children: ReactNode }) => (
  <g className="bw-label">
    {line && <path d={line} />}
    <text x={x} y={y} textAnchor={anchor}>{children}</text>
  </g>
);

/* ---------- 01: a film of oil lying on the water, seen from just above ---------- */
function Film() {
  const slick = 'M150 372C128 320 214 286 300 292S420 262 516 282S682 300 668 356S600 420 514 418S414 462 318 444S172 424 150 372Z';
  return (
    <>
      <rect width="800" height="210" fill="url(#bw-air)" />
      <ellipse cx="560" cy="200" rx="330" ry="90" fill="url(#bw-glow)" />
      <Water y={205} />
      <path d="M0 205H800" stroke="#e9c97a" strokeOpacity=".6" />
      {[226, 250, 282, 322, 470, 510, 552, 592].map((y, i) => {
        const w = 40 + (y - 205) / 5, h = 3 + (y - 205) / 40;
        return <path key={y} className="bw-wave" style={{ animationDelay: `${i * -1.7}s`, opacity: r(0.14 + (i % 3) * 0.05) }} d={`M-120 ${y}q${r(w / 2)} ${r(-h)} ${r(w)} 0${`t${r(w)} 0`.repeat(Math.ceil(1040 / w))}`} />;
      })}
      {[1.13, 1.27].map((k, i) => <path key={k} d={slick} className="bw-ripple" transform={`translate(${r(409 * (1 - k))} ${r(362 * (1 - k))}) scale(${k})`} style={{ animationDelay: `${i * -2}s` }} />)}
      <g className="bw-slick">
        <path d={slick} transform="translate(0 13)" fill="#54390b" />
        <path d={slick} fill="url(#bw-oil)" stroke="#fbe9a9" strokeWidth="1.5" />
        <path className="bw-swirl" d="M206 368c40 -46 108 -18 154 -38s104 -40 164 -14s90 14 108 34M232 396c46 6 68 26 126 14s74 -42 138 -30s84 -2 112 -20M262 324c30 -16 68 2 98 -12s62 -16 96 -4" />
        <clipPath id="bw-slick-clip"><path d={slick} /></clipPath>
        <g clipPath="url(#bw-slick-clip)"><g transform="skewX(-24)"><rect className="bw-glide" x="200" y="240" width="130" height="240" fill="url(#bw-sheen)" /></g></g>
      </g>
      <ellipse cx="672" cy="452" rx="44" ry="14" fill="url(#bw-oil)" /><ellipse cx="132" cy="458" rx="28" ry="9" fill="url(#bw-oil)" />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} className="bw-mote" cx={r(90 + rand(i, 5) * 620)} cy={r(230 + rand(i, 6) * 330)} r={r(1.4 + rand(i, 7) * 1.8)} style={{ animationDelay: `${i * -1.1}s` }} />)}
      <Label x={630} y={250} anchor="middle" line="M610 262L578 312">Oil film</Label>
      <Label x={400} y={535} anchor="middle">Water</Label>
    </>
  );
}

/* ---------- 02: under the film, cells release biosurfactant that travels up to the oil ---------- */
const CELLS = [{ x: 232, y: 372, a: -17, s: 1.25 }, { x: 574, y: 446, a: 14, s: 1, spore: true }, { x: 556, y: 272, a: -30, s: 0.82, dividing: true }];

function Cells() {
  return (
    <>
      <Water />
      <ellipse cx="360" cy="330" rx="360" ry="230" fill="url(#bw-glow)" opacity=".5" />
      {/* the underside of the oil film */}
      <path d="M0 0H800V104C700 130 640 92 540 108S380 142 280 116S90 96 0 128Z" fill="url(#bw-oil-deep)" />
      <path d="M0 128C90 96 180 90 280 116S440 124 540 108S700 130 800 104" fill="none" stroke="#fbe9a9" strokeWidth="2.5" />
      <g opacity=".28" transform="translate(130 228) rotate(24) scale(.62)"><Bacillus /></g>
      <g opacity=".22" transform="translate(704 196) rotate(-58) scale(.5)"><Bacillus /></g>
      {Array.from({ length: 12 }, (_, i) => {
        const c = CELLS[i % 3];
        const sx = c.x + (rand(i, 8) - 0.5) * 110 * c.s, sy = c.y - 24 * c.s;
        const ex = 90 + i * 57 + (rand(i, 9) - 0.5) * 30, ey = 154 + rand(i, 10) * 74;
        const delay = `${r(-i * 0.55)}s`;
        return (
          <g key={i}>
            <path className="bw-trail" pathLength="1" style={{ animationDelay: delay }} d={`M${r(sx)} ${r(sy)}Q${r(sx - 40 + rand(i, 11) * 80)} ${r((sy + ey) / 2)} ${r(ex)} ${r(ey)}`} />
            <g transform={`translate(${r(ex)} ${r(ey)}) rotate(${r(rand(i, 12) * 70 - 35)}) scale(.62)`}>
              <g className="bw-release" style={vars({ '--dx': `${r((sx - ex) * 1.5)}px`, '--dy': `${r((sy - ey) * 1.5)}px`, animationDelay: delay })}><Molecule /></g>
            </g>
          </g>
        );
      })}
      {CELLS.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y})`}>
          <g className="bw-arrive" style={{ animationDelay: `${i * 0.35}s` }}>
            <g className="bw-drift" style={{ animationDelay: `${i * -2.6}s` }}>
              <g transform={`rotate(${c.a}) scale(${c.s})`}><Bacillus spore={c.spore} dividing={c.dividing} /></g>
            </g>
          </g>
        </g>
      ))}
      <Label x={400} y={62} anchor="middle">Oil</Label>
      <Label x={172} y={522} anchor="middle" line="M180 498L206 420"><tspan fontStyle="italic">Bacillus</tspan> cell</Label>
      <Label x={420} y={560} anchor="middle">Released biosurfactant</Label>
    </>
  );
}

/* ---------- 03: close up at the boundary between oil and water ---------- */
const DROP = { x: 612, y: 372, r: 62 };

function Interface() {
  const face = `M0 262H500C550 262 552 ${DROP.y - DROP.r - 18} ${DROP.x - DROP.r} ${DROP.y - 10}A${DROP.r} ${DROP.r} 0 1 0 ${DROP.x + DROP.r} ${DROP.y - 10}C682 292 690 262 740 262H800`;
  return (
    <>
      <Water />
      <path d={`${face}V0H0Z`} fill="url(#bw-oil-deep)" />
      {/* the oil's own long chains, faintly */}
      {Array.from({ length: 26 }, (_, i) => <path key={i} className="bw-chain" transform={`translate(${r((i % 9) * 92 + rand(i, 13) * 40)} ${r(24 + Math.floor(i / 9) * 62 + rand(i, 14) * 26)}) rotate(${r(rand(i, 15) * 50 - 25)})`} d="M0 0l9 -5l9 5l9 -5l9 5l9 -5" />)}
      <path d={face} fill="none" stroke="#fbe9a9" strokeWidth="3" />
      <path className="bw-gleam" d={face} pathLength="1" />
      {/* a few water molecules */}
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`translate(${r(60 + rand(i, 16) * 440)} ${r(350 + rand(i, 17) * 90)}) rotate(${r(rand(i, 18) * 360)})`}>
          <g className="bw-mote-slow" style={{ animationDelay: `${i * -0.8}s` }}><circle r="5" fill="#e7a39c" opacity=".45" /><circle cx="-6" cy="5" r="2.8" fill="#fffaf0" opacity=".4" /><circle cx="6" cy="5" r="2.8" fill="#fffaf0" opacity=".4" /></g>
        </g>
      ))}
      {/* molecules turn until tails sit in the oil and heads in the water */}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${75 + i * 58} 284) rotate(180) scale(1.15)`}>
          <g className="bw-orient" style={vars({ '--spin': `${r(rand(i, 19) * 260 - 130)}deg`, animationDelay: `${r(i * 0.13)}s` })}><Molecule /></g>
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const deg = -12 + i * 25.5, a = (deg * Math.PI) / 180;
        return (
          <g key={i} transform={`translate(${r(DROP.x + Math.cos(a) * (DROP.r + 12))} ${r(DROP.y - 10 + Math.sin(a) * (DROP.r + 12))}) rotate(${r(deg + 90)}) scale(.82)`}>
            <g className="bw-orient" style={vars({ '--spin': `${r(rand(i, 20) * 260 - 130)}deg`, animationDelay: `${r(1 + i * 0.1)}s` })}><Molecule /></g>
          </g>
        );
      })}
      {/* a micelle, only where molecules are plentiful enough */}
      <g transform="translate(220 446)">
        <g className="bw-drift">
          <circle r="62" fill="url(#bw-glow)" opacity=".6" />
          {Array.from({ length: 11 }, (_, i) => <g key={i} transform={`rotate(${r((i * 360) / 11)}) translate(0 -42) scale(.66)`}><Molecule /></g>)}
        </g>
      </g>
      <Label x={232} y={542} anchor="middle">Micelle (above CMC)</Label>
      {/* tension falls as the molecules take their places */}
      <g className="bw-gauge" transform="translate(130 58)">
        <rect x="-16" y="-34" width="262" height="70" rx="14" />
        <text x="0" y="-8">Interfacial tension ↓</text>
        <rect className="bw-gauge-track" x="0" y="8" width="230" height="9" rx="4.5" />
        <rect className="bw-gauge-fill" x="0" y="8" width="230" height="9" rx="4.5" />
      </g>
      <Label x={456} y={182} line="M452 188L432 226">Oil-loving tail</Label>
      <Label x={362} y={360} line="M366 340L424 296">Water-loving head</Label>
    </>
  );
}

/* ---------- 04: the film has broken up; coated droplets spread through the water ---------- */
const DROPS: [number, number, number][] = [[258, 318, 70], [520, 252, 48], [590, 436, 60], [388, 476, 34], [132, 452, 30], [412, 172, 24], [684, 208, 30], [126, 212, 24], [688, 342, 20]];

function Dispersed() {
  return (
    <>
      <Water />
      <ellipse cx="400" cy="90" rx="380" ry="130" fill="url(#bw-glow)" opacity=".55" />
      {/* what is left of the film */}
      {[[40, 176, 62], [300, 120, 82], [478, 70, 62], [622, 150, 66]].map(([x, w], i) => (
        <path key={x} className="bw-wisp" style={{ animationDelay: `${i * -1.5}s` }} d={`M${x} 70q${w * 0.2} -14 ${w * 0.55} -5t${w * 0.45} 7q-${w * 0.3} 13 -${w * 0.62} 8t-${w * 0.38} -10Z`} fill="url(#bw-oil)" />
      ))}
      <path className="bw-wave" d="M-120 70q45 -9 90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0" />
      {DROPS.map(([x, y, size], i) => {
        const n = Math.max(7, Math.round((size * 6.28) / 21)), k = size > 45 ? 0.72 : 0.55;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="bw-scatter" style={vars({ '--dx': `${r((400 - x) * 0.8)}px`, '--dy': `${r(80 - y)}px`, animationDelay: `${r(i * 0.12)}s` })}>
              <g className="bw-drift" style={{ animationDelay: `${i * -1.9}s` }}>
                <circle r={size + 30} fill="url(#bw-glow)" opacity=".55" />
                <circle r={size} fill="url(#bw-drop)" />
                {Array.from({ length: n }, (_, m) => {
                  const deg = (m * 360) / n;
                  return <g key={m} transform={`rotate(${r(deg)}) translate(0 ${-(size + 3)}) scale(${k})`}><Molecule /></g>;
                })}
                <ellipse cx={r(-size * 0.3)} cy={r(-size * 0.34)} rx={r(size * 0.2)} ry={r(size * 0.11)} fill="#fffdf0" opacity=".8" transform={`rotate(-35 ${r(-size * 0.3)} ${r(-size * 0.34)})`} />
              </g>
            </g>
          </g>
        );
      })}
      <Label x={258} y={556} anchor="middle" line="M258 530L258 408">Coated droplet</Label>
      <Label x={524} y={556} anchor="middle">More surface area</Label>
    </>
  );
}

export const SCENES = [Film, Cells, Interface, Dispersed];
