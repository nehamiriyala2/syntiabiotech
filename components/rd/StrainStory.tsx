'use client';

import { useEffect, useRef, useState } from 'react';
import { STRAINS } from '@/content/site';

const r2 = (v: number) => Math.round(v * 100) / 100;

// Illustrative arrangements only, to tell the sections apart. Not micrographs.
const LAYOUTS: ((i: number) => [number, number, number])[] = [
  (i) => { const a = i * 2.39996, R = 34 * Math.sqrt(i); return [r2(250 + Math.cos(a) * R), r2(250 + Math.sin(a) * R), r2((i * 47) % 180)]; },
  (i) => [r2(90 + (i % 5) * 80), r2(110 + Math.floor(i / 5) * 72), r2((i % 2) * 90)],
  (i) => { const a = (i / 24) * Math.PI * 2; const R = i % 2 ? 175 : 110; return [r2(250 + Math.cos(a) * R), r2(250 + Math.sin(a) * R), r2((a * 180) / Math.PI)]; },
  (i) => { const b = i % 4, k = Math.floor(i / 4); return [r2(250 + (b - 1.5) * (30 + k * 30)), r2(70 + k * 70), r2((b - 1.5) * 18)]; },
];

/** The strain view stays put and rearranges as each strain's text scrolls past. */
export default function StrainStory() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-60% 0px -35% 0px' },
    );
    list.current!.querySelectorAll('article').forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mx-auto grid max-w-6xl md:grid-cols-2 md:gap-16">
      <figure className="sticky top-[5.5rem] z-10 flex h-[40svh] flex-col items-center justify-center bg-wine md:top-24 md:h-[calc(100svh-7rem)]">
        <svg viewBox="0 0 500 500" aria-hidden className="min-h-0 w-full flex-1">
          <circle cx="250" cy="250" r="232" fill="#22090d" stroke="#B8912F" strokeWidth="3" />
          {Array.from({ length: 24 }, (_, i) => {
            const [x, y, a] = LAYOUTS[active](i);
            return (
              <g key={i} style={{ transform: `translate(${x}px, ${y}px) rotate(${a}deg)`, transition: `transform 1.1s cubic-bezier(.7,0,.2,1) ${i * 14}ms` }}>
                <rect x="-27" y="-10" width="54" height="20" rx="10" fill={i % 6 === 0 ? '#DC2127' : '#a8655a'} stroke="#F3DF9A" strokeOpacity=".45" />
              </g>
            );
          })}
        </svg>
        <figcaption className="pb-2 pt-3 text-center">
          <span className="block font-display text-lg italic text-gold-light md:text-2xl">{STRAINS[active].name}</span>
          <span className="text-xs text-warm/60">Illustration, not a micrograph</span>
        </figcaption>
      </figure>
      <div ref={list}>
        {STRAINS.map((s, i) => (
          <article key={s.name} data-i={i} className="flex min-h-[55svh] flex-col justify-center py-12 md:min-h-[90svh]">
            <h2 className="font-display text-3xl italic md:text-4xl">{s.name}</h2>
            <p className="mt-6 text-lg leading-relaxed text-warm/85">{s.text}</p>
            <h3 className="mt-8 text-sm uppercase tracking-[0.18em] text-gold-light">Current research focus</h3>
            <ul className="mt-4">
              {s.focus.map((f) => <li key={f} className="border-t border-warm/15 py-3">{f}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
