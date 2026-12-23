'use client';

import { useState } from 'react';
import { INDUSTRIES } from '@/content/site';

const r2 = (v: number) => Math.round(v * 100) / 100;
const N = 90;

// One field of cells, a different arrangement for each industry.
const PATTERNS: ((i: number) => [number, number, number])[] = [
  // furrows with sprouts
  (i) => { const col = i % 10, row = Math.floor(i / 10); return [40 + col * 36, 90 + row * 30 + Math.sin(col * 1.3) * 10, row % 3 === 0 ? 9 : 4]; },
  // twin helix
  (i) => { const t = i / N, side = i % 2 ? 1 : -1; return [30 + t * 340, 200 + side * Math.sin(t * Math.PI * 4) * 90, 4 + 5 * Math.abs(Math.cos(t * Math.PI * 4))]; },
  // waves
  (i) => { const col = i % 18, row = Math.floor(i / 18); return [30 + col * 20, 100 + row * 50 + Math.sin(col * 0.7 + row) * 18, 3 + ((col + row) % 4) * 1.6]; },
  // settling rings
  (i) => { const ring = i < 12 ? 0 : i < 36 ? 1 : 2; const n = [12, 24, 54][ring], k = i - [0, 12, 36][ring]; const a = (k / n) * Math.PI * 2; const R = [45, 100, 165][ring]; return [200 + Math.cos(a) * R, 200 + Math.sin(a) * R, [10, 7, 4][ring]]; },
  // phyllotaxis
  (i) => { const a = i * 2.39996, R = 18 * Math.sqrt(i); return [200 + Math.cos(a) * R, 200 + Math.sin(a) * R, 3 + i / 18]; },
];

/** Animation idea: the same cells regroup when you choose an industry. */
export default function Industries() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-wine px-5 py-20 text-warm md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl md:text-5xl">Industries we serve</h2>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <ul>
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.name} className="border-t border-warm/15">
                <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  className="w-full py-5 text-left">
                  <span className={`block font-display text-xl transition-colors md:text-2xl ${active === i ? 'text-gold-light' : 'text-warm/70'}`}>{ind.name}</span>
                  <span className={`mt-2 block leading-relaxed text-warm/80 ${active === i ? '' : 'md:text-warm/50'}`}>{ind.offer}</span>
                </button>
              </li>
            ))}
          </ul>
          <svg viewBox="0 0 400 400" aria-hidden className="order-first mx-auto w-full max-w-[15rem] md:order-last md:max-w-md">
            {Array.from({ length: N }, (_, i) => {
              const [x, y, r] = PATTERNS[active](i);
              return (
                <circle key={i} r={1} fill={i % 7 === 0 ? '#F3DF9A' : i % 3 === 0 ? '#B8912F' : '#DC2127'}
                  style={{ transform: `translate(${r2(x)}px, ${r2(y)}px) scale(${r2(r)})`, transition: `transform .9s cubic-bezier(.7,0,.2,1) ${(i % 15) * 18}ms` }} />
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
