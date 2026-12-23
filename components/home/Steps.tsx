'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Cell from './Cell';

// "How Bacillus works": a simplified illustration of one research area.
// Surfactin-type biosurfactants are drawn as a ring-shaped water-loving head with one oil-loving tail.
const STEPS = [
  { title: 'Oil clings', text: 'Oil spreads over a surface and stays there.' },
  { title: 'Bacillus at work', text: 'Some Bacillus strains make biosurfactants.' },
  { title: 'Micelles form', text: 'Tails turn into the oil and heads face the water.' },
  { title: 'Droplets lift', text: 'The oil breaks into small droplets.' },
];

const r = (v: number) => Math.round(v * 10) / 10;
const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const move = (x: number, y: number, rotate = 0, sx = 1, sy = sx): CSSProperties => ({ transform: `translate(${r(x)}px, ${r(y)}px) rotate(${r(rotate)}deg) scale(${sx}, ${sy})` });

// x, y, angle of each cell; they drift in at step 2 and stay
const CELLS = [[118, 116, -18], [494, 96, 24], [446, 214, -8]];
const DROPS = [[160, 170], [322, 92], [466, 198]];

function molecule(i: number, step: number): { style: CSSProperties; shown: boolean } {
  const drop = i % 3, k = Math.floor(i / 3);
  if (step < 2) {
    // released around the cells (before that, still inside them and unseen)
    const [cx, cy] = CELLS[drop];
    return step === 0
      ? { style: move(cx, cy, 0, 0.3), shown: false }
      : { style: move(cx + (rand(i, 1) - 0.5) * 200, cy - 10 + rand(i, 2) * 100, rand(i, 3) * 360), shown: true };
  }
  if (step === 2) {
    // packed along the face of the oil, tails inside
    const a = Math.PI + (Math.PI * (i + 0.5)) / 24;
    return { style: move(310 + Math.cos(a) * 160, 338 + Math.sin(a) * 104, (a * 180) / Math.PI + 90), shown: true };
  }
  const a = (Math.PI * 2 * k) / 8, [cx, cy] = DROPS[drop];
  return { style: move(cx + Math.cos(a) * 54, cy + Math.sin(a) * 54, (a * 180) / Math.PI + 90), shown: true };
}

// The micelles that assemble in the water at the third stage: centre x, y and size.
const MICELLES = [[262, 108, 1], [386, 86, 0.85]];
// Stage labels drawn inside the picture: [x, y, text].
const LABELS: [number, number, string][] = [[310, 190, 'Oil film on a surface'], [310, 36, 'Cells release biosurfactant'], [310, 36, 'Heads out, tails in'], [310, 36, 'Small droplets lift away']];

function Scene({ step, label, id }: { step: number; label: string; id: string }) {
  return (
    <svg viewBox="0 0 620 400" className="hm-scene" role="img" aria-label={label}>
      <defs>
        <radialGradient id={`${id}-oil`} cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="color-mix(in srgb, var(--gold) 35%, var(--cream))" /><stop offset=".45" stopColor="var(--glow)" /><stop offset="1" stopColor="var(--accent-text)" />
        </radialGradient>
        <radialGradient id={`${id}-head`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="color-mix(in srgb, var(--brand) 60%, var(--cream))" /><stop offset=".5" stopColor="color-mix(in srgb, var(--brand) 60%, var(--cream))" /><stop offset="1" stopColor="var(--brand)" />
        </radialGradient>
      </defs>

      {[84, 148, 212].map((y, i) => <path key={y} className="hm-wave" style={{ animationDelay: `${i * -3}s` }} d={`M-40 ${y}q55 -18 110 0t110 0t110 0t110 0t110 0t110 0t110 0`} />)}
      <rect className="hm-surface" x="0" y="336" width="620" height="64" />
      <path className="hm-surface-top" d="M0 336h620" />
      {[[60, 60, 3], [250, 40, 2], [580, 150, 4], [40, 220, 2], [560, 300, 3], [380, 30, 2], [200, 250, 2], [450, 140, 3]].map(([x, y, rr], i) => (
        <circle key={i} className="hm-bubble" cx={x} cy={y} r={rr} style={{ animationDelay: `${i * -1.3}s` }} />
      ))}

      {/* the oil film: flat at first, gathered up, then gone into droplets */}
      <g className="hm-move" style={{ ...move(310, 338, 0, step === 3 ? 0.2 : step === 2 ? 1 : 1.25, step === 3 ? 0.1 : step === 2 ? 1 : 0.62), opacity: step === 3 ? 0 : 1 }}>
        <g className="hm-breathe">
          <path className="hm-oil" fill={`url(#${id}-oil)`} d="M-158 0C-150 -62 -92 -104 0 -104S150 -62 158 0Z" />
          <path d="M-96 -52q28 -36 82 -38" fill="none" stroke="var(--paper)" strokeOpacity=".75" strokeWidth="8" strokeLinecap="round" />
        </g>
      </g>
      {DROPS.map(([x, y], i) => (
        <g key={i} className="hm-move" style={{ ...(step === 3 ? move(x, y) : move(250 + i * 60, 318, 0, 0.3)), opacity: step === 3 ? 1 : 0, transitionDelay: `${i * 180}ms` }}>
          <g className="hm-swim" style={{ animationDelay: `${i * -2.1}s` }}>
            <circle className="hm-halo" r="76" />
            <circle className="hm-oil" r="36" fill={`url(#${id}-oil)`} />
            <circle cx="-12" cy="-13" r="8" fill="var(--paper)" opacity=".75" />
            {[0, 1, 2].map((b) => <circle key={b} className="hm-rise-dot" cx={-22 + b * 22} cy="-62" r={3 - b * 0.5} style={{ animationDelay: `${i * 0.7 + b * 0.9}s` }} />)}
          </g>
        </g>
      ))}

      {/* free micelles gather in the water, one molecule after another */}
      {MICELLES.map(([x, y, size], m) => (
        <g key={m} transform={`translate(${x} ${y}) scale(${size})`}>
          <g className="hm-swim" style={{ animationDelay: `${m * -4}s` }}>
            {Array.from({ length: 10 }, (_, i) => {
              const deg = i * 36, a = (deg * Math.PI) / 180, on = step === 2, far = on ? 34 : 88;
              return (
                <g key={i} className="hm-move" style={{ ...move(Math.cos(a) * far, Math.sin(a) * far, deg + (on ? 90 : 250), 0.72), opacity: on ? 1 : 0, transitionDelay: `${i * 90 + m * 300}ms` }}>
                  <path className="hm-tail" d="M0 6q7 4 0 9t0 9t0 8" />
                  <circle r="8" fill={`url(#${id}-head)`} />
                </g>
              );
            })}
          </g>
        </g>
      ))}

      {step === 1 && CELLS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 1].map((ring) => <circle key={ring} className="hm-signal" r="62" style={{ animationDelay: `${i * 0.5 + ring * 1.4}s` }} />)}
        </g>
      ))}

      {CELLS.map(([x, y, a], i) => (
        <g key={i} className="hm-move" style={{ ...(step === 0 ? move(x + (i ? 180 : -180), y - 80, a, 0.8) : move(x, y, a, 0.8)), opacity: step === 0 ? 0 : step === 1 ? 1 : 0.35, transitionDelay: `${i * 160}ms` }}>
          <g className="hm-swim" style={{ animationDelay: `${i * -3}s` }}><Cell /></g>
        </g>
      ))}

      {Array.from({ length: 24 }, (_, i) => {
        const m = molecule(i, step);
        return (
          <g key={i} className="hm-move" style={{ ...m.style, opacity: m.shown ? 1 : 0, transitionDelay: `${(i % 8) * 80}ms` }}>
            <g className="hm-jiggle" style={{ animationDelay: `${rand(i, 4) * -3}s` }}>
              <path className="hm-tail" d="M0 6q7 4 0 9t0 9t0 8" />
              <circle r="8" fill={`url(#${id}-head)`} />
            </g>
          </g>
        );
      })}

      {step === 2 && (
        <g className="hm-callouts" data-label>
          <path d="M150 92H214M150 136L252 112" />
          <circle cx="214" cy="92" r="3.5" /><circle cx="252" cy="112" r="3.5" />
          <text x="144" y="97" textAnchor="end">Water-loving head</text>
          <text x="144" y="141" textAnchor="end">Oil-loving tail</text>
        </g>
      )}
      {step === 3 && <path className="hm-gleam" d="M0 336h620" pathLength="1" />}

      <text key={`${id}-${step}`} x={LABELS[step][0]} y={LABELS[step][1]} textAnchor="middle" data-label>{LABELS[step][2]}</text>
    </svg>
  );
}

export default function Steps() {
  const [step, setStep] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const box = list.current?.getBoundingClientRect();
      if (!box?.height) return;
      const done = Math.min(1, Math.max(0, (innerHeight / 2 - box.top) / box.height));
      root.current?.style.setProperty('--p', done.toFixed(3));
    };
    const ask = () => { raf ||= requestAnimationFrame(measure); };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    measure();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setStep(items.current.indexOf(e.target as HTMLLIElement));
    }, { rootMargin: '-50% 0px -50% 0px' });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    items.current[i]?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'center' });
  };

  return (
    <div className="hm-wrap hm-how" ref={root}>
      <div className="hm-lens">
        <div className="hm-lens-view">
          <Scene id="lens" step={step} label={`Stage ${step + 1}: ${STEPS[step].title}. ${STEPS[step].text}`} />
        </div>
        <div className="hm-lens-bar">
          {STEPS.map((s, i) => (
            <button key={s.title} type="button" onClick={() => go(i)} data-done={i < step || undefined} aria-current={i === step ? 'step' : undefined}>0{i + 1}<span>{s.title}</span></button>
          ))}
        </div>
        <ul className="hm-key">
          <li><i className="k-oil" />Oil</li>
          <li><i className="k-cell" />Bacillus cell</li>
          <li><i className="k-head" />Biosurfactant</li>
        </ul>
        <p>Simplified illustration, not to scale</p>
      </div>

      <ol className="hm-how-steps" ref={list}>
        {STEPS.map((s, i) => (
          <li key={s.title} ref={(el) => { items.current[i] = el; }} data-active={i === step || undefined}>
            <div>
              <span aria-hidden>0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="hm-still"><Scene id={`still-${i}`} step={i} label={s.title} /></div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
