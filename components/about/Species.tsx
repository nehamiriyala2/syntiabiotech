'use client';

import { useState } from 'react';
import type { STRAINS } from '@/content/site';

// where each species sits on the diagram, in percent
const SPOTS = [[24, 22], [74, 14], [20, 76], [68, 72]];

/** Four linked molecules, one per species; choosing one shows what the company says about it. */
export default function Species({ strains }: { strains: typeof STRAINS }) {
  const [on, setOn] = useState(0);
  return (
    <div className="ab-species">
      <div className="ab-map" data-reveal="up">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {SPOTS.map(([x, y], i) => (
            <line key={i} x1="48" y1="47" x2={x} y2={y} data-on={i === on || undefined} />
          ))}
          <path d={`M${SPOTS[0]}L${SPOTS[1]}L${SPOTS[3]}L${SPOTS[2]}Z`} />
        </svg>
        <span className="ab-core" aria-hidden><em>Bacillus</em></span>
        {strains.map((s, i) => (
          <button key={s.name} type="button" className="ab-node" style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%` }}
            aria-pressed={i === on} aria-controls={`species-${i}`} onClick={() => setOn(i)} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <i aria-hidden />
            <em>{s.name.replace('Bacillus', 'B.')}</em>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {strains.map((s, i) => (
          <article key={s.name} id={`species-${i}`} className="ab-detail" hidden={i !== on}>
            <h3><em>{s.name}</em></h3>
            <p>{s.text}</p>
            <h4>Current research focus</h4>
            <ul>{s.focus.map((f, k) => <li key={f} style={{ animationDelay: `${k * 90}ms` }}>{f}</li>)}</ul>
          </article>
        ))}
      </div>
    </div>
  );
}
