'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useEffect } from 'react';

/**
 * The reusable scroll animations of the R&D and Products pages, switched on by data attributes.
 * The pages are served in their final state; this only animates towards it, so without script or
 * with reduced motion everything is simply there.
 *   data-split="chars|words|lines"  headline and paragraph reveals
 *   data-clip="up|left|right"       picture wipes open while it settles from a larger size
 *   data-zoom                       picture grows slowly with the scroll
 *   data-drift="12"                 element moves against the scroll (percent of itself)
 *   data-rise                       children arrive one after another
 *   data-grow                       chart bars grow from the left
 *   data-expand                     frame opens from an inset card to full width
 */
export default function Cinema() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
      // plays on first sight and stays. Not `once`: a trigger that kills itself while being created
      // (already scrolled past, as after a page change) breaks ScrollTrigger's refresh
      const once = (trigger: Element, start = 'top 86%') => ({ trigger, start, toggleActions: 'play none none none' });
      const through = (trigger: Element) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: true });

      all('[data-split]').forEach((el) => {
        const kind = el.dataset.split!;
        const delay = Number(el.dataset.delay) || 0;
        SplitText.create(el, {
          type: kind === 'chars' ? 'words,chars' : kind,
          mask: kind === 'chars' ? 'words' : (kind as 'words' | 'lines'),
          autoSplit: true,
          onSplit: (split) => {
            const parts = kind === 'chars' ? split.chars : kind === 'words' ? split.words : split.lines;
            return gsap.from(parts, {
              yPercent: 112,
              duration: kind === 'chars' ? 0.7 : 0.85,
              stagger: kind === 'chars' ? 0.016 : kind === 'words' ? 0.05 : 0.09,
              delay,
              ease: 'power3.out',
              scrollTrigger: once(el),
            });
          },
        });
      });

      all('[data-clip]').forEach((el) => {
        const from = { up: 'inset(100% 0 0 0)', left: 'inset(0 100% 0 0)', right: 'inset(0 0 0 100%)' }[el.dataset.clip!] ?? 'inset(100% 0 0 0)';
        const timeline = gsap.timeline({ scrollTrigger: once(el, 'top 82%') });
        timeline.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0 0 0%)', duration: 1.15, ease: 'power3.inOut', clearProps: 'clipPath' });
        const img = el.querySelector('img');
        if (img) timeline.from(img, { scale: 1.3, duration: 1.6, ease: 'power2.out' }, 0);
      });

      all('[data-zoom]').forEach((el) => gsap.fromTo(el, { scale: 1 }, { scale: 1.16, ease: 'none', scrollTrigger: through(el.parentElement!) }));
      all('[data-drift]').forEach((el) => {
        const d = Number(el.dataset.drift) || 8;
        gsap.fromTo(el, { yPercent: -d }, { yPercent: d, ease: 'none', scrollTrigger: through(el.parentElement!) });
      });
      all('[data-rise]').forEach((el) => gsap.from(el.children, { y: 44, autoAlpha: 0, duration: 0.7, stagger: 0.09, ease: 'power2.out', clearProps: 'all', scrollTrigger: once(el) }));
      all('[data-grow]').forEach((el) => gsap.from(el.querySelectorAll('i'), { scaleX: 0, transformOrigin: 'left', duration: 1, stagger: 0.05, ease: 'power2.out', scrollTrigger: once(el, 'top 75%') }));
      all('[data-expand]').forEach((el) => gsap.fromTo(el, { clipPath: 'inset(14% 12% 14% 12% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 15%', scrub: true } }));
    });

    // pictures that load late move everything below them
    let timer = 0;
    const refresh = () => { clearTimeout(timer); timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200); };
    const watch = new ResizeObserver(refresh);
    watch.observe(document.body);

    // arriving at an address with an anchor: the pinned sections above it change height after the
    // first paint, so go to it again once they have settled, unless the visitor has started scrolling
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    const settle = target ? window.setTimeout(() => { ScrollTrigger.refresh(); target.scrollIntoView({ behavior: 'instant' }); }, 600) : 0;
    const stop = () => clearTimeout(settle);
    addEventListener('wheel', stop, { passive: true, once: true });
    addEventListener('touchstart', stop, { passive: true, once: true });

    return () => { clearTimeout(timer); stop(); removeEventListener('wheel', stop); removeEventListener('touchstart', stop); watch.disconnect(); mm.revert(); };
  }, []);
  return null;
}
