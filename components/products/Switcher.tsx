'use client';

import { useEffect, useRef, useState } from 'react';
import { PRODUCT_CATEGORIES } from '@/content/products';

const LINKS: readonly (readonly [string, string])[] = [...PRODUCT_CATEGORIES, ['bacillus', 'Bacillus Solutions']];

/** Stays under the header and marks the category on screen. */
export default function Switcher() {
  const [current, setCurrent] = useState<string>(LINKS[0][0]);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = () => {
      const passed = LINKS.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.45);
      setCurrent(passed.length ? passed[passed.length - 1][0] : LINKS[0][0]);
    };
    move();
    addEventListener('scroll', move, { passive: true });
    return () => removeEventListener('scroll', move);
  }, []);
  // on narrow screens the bar scrolls sideways: keep the marked link in it
  useEffect(() => {
    const el = bar.current!;
    const link = el.querySelector<HTMLElement>('[aria-current]');
    if (link) el.scrollTo({ left: link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2 });
  }, [current]);
  return (
    <nav className="switcher" aria-label="Product categories">
      <div ref={bar}>
        {LINKS.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>{name}</a>)}
      </div>
    </nav>
  );
}
