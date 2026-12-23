'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { STRAINS } from '@/content/site';
import Cell from './Cell';
import './deck.css';

// One look per strain, in the order of STRAINS: photo, and how its cell is drawn (angle, spore).
const LOOKS: { photo: string; alt: string; angle: number; spore?: 'central' | 'end'; focus?: string }[] = [
  { photo: 'rd-subtilis', alt: 'Two red culture plates held in gloved hands', angle: -24, spore: 'central' },
  { photo: 'rd-licheniformis', alt: 'Stainless steel fermentation tanks', angle: 28, spore: 'central', focus: '40% 50%' },
  { photo: 'rd-coagulans', alt: 'White capsules on a pale surface', angle: -36, spore: 'end', focus: '45% 55%' },
  { photo: 'rd-amylo', alt: 'Sprouting grain with visible roots', angle: 18, spore: 'central' },
];

/**
 * The strain cards pin one above another (CSS sticky, so scrolling is never taken over).
 * The script only measures how far each card has been covered, and the cards beneath step back by that much.
 */
export default function Deck() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...list.current!.children] as HTMLElement[];
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      // read every position first, then write
      const arrived = items.map((el) => {
        const style = getComputedStyle(el);
        if (style.position !== 'sticky' || still.matches) return 0;
        const travel = el.getBoundingClientRect().top - parseFloat(style.top);
        return Math.min(1, Math.max(0, 1 - travel / el.offsetHeight));
      });
      let above = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        items[i].style.setProperty('--depth', above.toFixed(3));
        above += arrived[i];
      }
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);

  return (
    <ol className="hm-deck" ref={list}>
      {STRAINS.map((s, i) => (
        <li key={s.name} style={{ '--i': i } as CSSProperties}>
          <article className="hm-card">
            <p className="hm-card-tab" aria-hidden><b>0{i + 1}</b><i>{s.name}</i></p>
            <figure>
              <img src={`/images/${LOOKS[i].photo}.webp`} alt={LOOKS[i].alt} style={{ objectPosition: LOOKS[i].focus }} loading="lazy" />
            </figure>
            <div className="hm-card-info">
              <svg viewBox="-110 -60 220 120" aria-hidden>
                <g transform={`rotate(${LOOKS[i].angle}) scale(.95)`}><g className="hm-swim"><Cell spore={LOOKS[i].spore} /></g></g>
              </svg>
              <h3><i>{s.name}</i></h3>
              <p>{s.text}</p>
              <ul>{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
