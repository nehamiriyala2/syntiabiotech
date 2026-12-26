'use client';

import { createElement, useEffect, useRef, type ReactNode } from 'react';
import './reveal.css';

type Props = { as?: 'h1' | 'h2' | 'h3' | 'p' | 'li'; delay?: number; className?: string; id?: string; children: ReactNode };

/**
 * Text that fades and slides up each time it comes back on screen. The server sends it visible:
 * only this script ever hides it, so it stays readable if the script fails.
 */
export default function Reveal({ as = 'p', delay = 0, className, id, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const enter = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && el.classList.contains('rv-off')) el.classList.replace('rv-off', 'rv-in');
    });
    // hidden again only once it is well off screen, so the slide itself cannot set it off
    const leave = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) return;
      el.classList.remove('rv-in');
      el.classList.add('rv-off');
    }, { rootMargin: '60px 0px' });
    enter.observe(el);
    leave.observe(el);
    return () => { enter.disconnect(); leave.disconnect(); el.classList.remove('rv-in', 'rv-off'); };
  }, []);
  return createElement(as, { ref, id, className, style: delay ? { animationDelay: `${delay}ms` } : undefined }, children);
}
