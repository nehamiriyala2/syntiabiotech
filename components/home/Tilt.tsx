'use client';

import { useEffect } from 'react';

/** Leans any [data-tilt] element towards the pointer. Mouse only, and not for reduced motion. */
export default function Tilt() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    let current: HTMLElement | null = null;
    const reset = () => {
      current?.style.removeProperty('--rx');
      current?.style.removeProperty('--ry');
      current = null;
    };
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-tilt]');
      if (el !== current) reset();
      if (!el) return;
      current = el;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--ry', `${(((e.clientX - box.left) / box.width - 0.5) * 8).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - (e.clientY - box.top) / box.height) * 8).toFixed(2)}deg`);
    };
    addEventListener('pointermove', move, { passive: true });
    return () => {
      removeEventListener('pointermove', move);
      reset();
    };
  }, []);
  return null;
}
