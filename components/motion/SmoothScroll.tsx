'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Lenis smooth scrolling on the R&D and Products pages, driven by GSAP's ticker so there is one
 * animation loop. Touch keeps the browser's own scrolling. With reduced motion nothing is loaded.
 */
export default function SmoothScroll() {
  const path = usePathname();
  useEffect(() => {
    if (!/^\/(r-and-d|products)(\/|$)/.test(path) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: true, lerp: 0.12, stopInertiaOnNavigate: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [path]);
  return null;
}
