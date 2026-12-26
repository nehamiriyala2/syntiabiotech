'use client';

import { useEffect, useRef } from 'react';

const NUMBERS: [number, string][] = [[7, 'Product Categories'], [19, 'Products in Portfolio'], [4, 'Enzyme Technologies'], [3, 'Microbial Biosurfactant Types']];
const pad = (n: number) => String(n).padStart(2, '0');

/** Counts up the first time the row is seen; the page is served with the final figures. */
export default function Numbers() {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = list.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight) return;
    const figures = [...el.querySelectorAll('strong')];
    figures.forEach((f) => { f.textContent = '00'; });
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        figures.forEach((f, i) => { f.textContent = pad(Math.round(NUMBERS[i][0] * (1 - (1 - t) ** 3))); });
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); figures.forEach((f, i) => { f.textContent = pad(NUMBERS[i][0]); }); };
  }, []);
  return (
    <ul className="rd-numbers" ref={list}>
      {NUMBERS.map(([n, label]) => <li key={label}><strong>{pad(n)}</strong><span>{label}</span></li>)}
    </ul>
  );
}
