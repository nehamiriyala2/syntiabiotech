'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PointerEvent, ReactNode, useEffect, useRef } from 'react';

/**
 * Panels that travel sideways while the page scrolls down, on screens wide and tall enough.
 * Otherwise (phones, reduced motion, no script) they are a plain stack.
 */
export default function Rail({ head, children }: { head: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const track = el.querySelector<HTMLElement>('.rail-track')!;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 801px) and (min-height: 440px) and (prefers-reduced-motion: no-preference)', () => {
      el.classList.add('is-rail');
      const travel = () => Math.max(track.scrollWidth - track.parentElement!.clientWidth, 0);
      const size = () => { el.style.height = `${travel() + innerHeight}px`; };
      size();
      ScrollTrigger.addEventListener('refreshInit', size);
      gsap.to(track, {
        x: () => -travel(),
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
      });
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', size);
        el.classList.remove('is-rail');
        el.style.height = '';
      };
    });
    return () => mm.revert();
  }, []);

  // the diagrams lean towards the pointer
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    const panel = (e.target as HTMLElement).closest<HTMLElement>('.mech');
    if (!panel || e.pointerType !== 'mouse') return;
    const box = panel.getBoundingClientRect();
    panel.style.setProperty('--mx', String((e.clientX - box.left) / box.width - 0.5));
    panel.style.setProperty('--my', String((e.clientY - box.top) / box.height - 0.5));
  };

  return (
    <div className="rail" ref={root}>
      <div className="rail-view">
        {head}
        <div className="rail-clip"><div className="rail-track" onPointerMove={lean}>{children}</div></div>
      </div>
    </div>
  );
}
