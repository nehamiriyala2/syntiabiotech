'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

/** R&D scroll motion. The page is served in its final state; this only animates towards it. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // photos drift a little inside their frames
      gsap.utils.toArray<HTMLElement>('.rd-par img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      // card rows arrive one after another
      gsap.utils.toArray<HTMLElement>('.rd-stagger').forEach((row) => {
        gsap.from(row.children, { y: 36, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', clearProps: 'all', scrollTrigger: { trigger: row, start: 'top 85%', once: true } });
      });
      gsap.from('.chart-bars i', { scaleX: 0, transformOrigin: 'left', duration: 0.9, stagger: 0.04, ease: 'power2.out', scrollTrigger: { trigger: '.chart', start: 'top 75%', once: true } });
    });
    // pictures that load late move everything below them
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);
    return () => { removeEventListener('load', refresh); mm.revert(); };
  }, []);
  return null;
}
