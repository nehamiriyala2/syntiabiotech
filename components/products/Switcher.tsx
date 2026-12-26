'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { categoryHref, PRODUCT_CATEGORIES } from '@/content/products';

const LINKS: readonly (readonly [string, string])[] = PRODUCT_CATEGORIES;

/** Stays under the header. On the full listing it jumps to a category and marks the one on screen;
    on a category page (`current` given) it moves between category pages. */
export default function Switcher({ current: page }: { current?: string }) {
  const [current, setCurrent] = useState<string>(page ?? LINKS[0][0]);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (page) return setCurrent(page);
    const move = () => {
      const passed = LINKS.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.45);
      setCurrent(passed.length ? passed[passed.length - 1][0] : LINKS[0][0]);
    };
    move();
    addEventListener('scroll', move, { passive: true });
    return () => removeEventListener('scroll', move);
  }, [page]);
  // on narrow screens the bar scrolls sideways: keep the marked link in it
  useEffect(() => {
    const el = bar.current!;
    const link = el.querySelector<HTMLElement>('[aria-current]');
    if (link) el.scrollTo({ left: link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2 });
  }, [current]);
  return (
    <nav className="switcher" aria-label="Product categories">
      <div ref={bar}>
        {LINKS.map(([id, name]) => page
          ? <Link key={id} href={categoryHref(id)} aria-current={current === id ? 'page' : undefined}>{name}</Link>
          : <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>{name}</a>)}
      </div>
    </nav>
  );
}
