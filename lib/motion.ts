'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Scroll animation scoped to one element. Skipped for reduced motion, so content is always visible without it. */
export function useMotion<T extends HTMLElement>(setup: (el: T) => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => setup(ref.current!), ref);
    return () => mm.revert();
    // The setup of a section never changes after mount.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}
