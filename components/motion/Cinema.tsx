'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useEffect } from 'react';
import './motion.css';

// pinned and scroll-scrubbed pieces choreograph themselves
const OWN = '.sci-track, .story, .stage, .chart, .compare, .rail-view, .micelle-art, .switcher, .pd-crumbs';
// boxes that arrive as one piece
const UNITS = '.card, .levels li, .rd-stats li, .tech-card';
const TEXT = `p, li, .uses > div, figcaption, .btn, ${UNITS}`;
const PICTURES = '.photo, .tech-photo, .tech-round, .intro-x-photo, .rhero-photo, .collection figure, .side-photo, .rd-approach figure, .row > .stage';

/**
 * The scroll animations of the R&D and Products pages. They apply to the page's own markup, so a
 * new section is animated without tagging it. The pages are served in their final state and this
 * only animates towards it: without script, or with reduced motion, everything is simply there.
 *   headings        line by line, sliding up
 *   text and cards  fade up, 100ms apart
 *   pictures        slide in from the side they sit on, then zoom slowly with the scroll
 *   .draws          each point arrives in turn and its line draws in
 * Extras by attribute: data-zoom, data-drift="6", data-grow, data-expand.
 */
export default function Cinema() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const main = document.querySelector('main')!;
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, main);
      // 20% into the screen; what is on screen when the page opens does not wait for a scroll
      const opening = (el: Element) => el.getBoundingClientRect().top + scrollY < innerHeight;
      const startOf = (el: Element) => (opening(el) ? 'top bottom' : 'top 80%');
      // plays on first sight and stays. Not `once`: a trigger that kills itself while being created
      // (already scrolled past, as after a page change) breaks ScrollTrigger's refresh
      const once = (trigger: Element) => ({ trigger, start: startOf(trigger), toggleActions: 'play none none none' });
      const through = (trigger: Element) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: true });

      all('h1, h2, h3').filter((el) => !el.closest(`${OWN}, ${UNITS}, .draws`)).forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (split) => gsap.from(split.lines, { yPercent: 105, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: once(el) }),
        });
      });

      const text = all(TEXT).filter((el) => !el.closest(`${OWN}, .draws`) && !el.parentElement!.closest(TEXT));
      gsap.set(text, { opacity: 0, y: 28 });
      const rise = (els: Element[]) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out', overwrite: true, clearProps: 'opacity,transform' });
      ScrollTrigger.batch(text.filter((el) => !opening(el)), { start: 'top 80%', onEnter: rise });
      rise(text.filter(opening));

      all(PICTURES).forEach((el) => {
        const box = el.getBoundingClientRect();
        const centre = (box.left + box.width / 2) / innerWidth;
        const far = innerWidth < 700 ? 40 : 90;
        const x = centre < 0.45 ? -far : centre > 0.55 ? far : 0;
        gsap.from(el, { x, y: x ? 0 : 40, opacity: 0, duration: 0.8, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: once(el) });
        const img = el.matches('.stage, .collection figure') ? null : el.querySelector(':scope > img');
        if (img && !img.hasAttribute('data-zoom')) gsap.fromTo(img, { scale: 1 }, { scale: 1.12, ease: 'none', scrollTrigger: through(el) });
      });

      all('.draws').forEach((list) => {
        all('.draws > li').filter((li) => li.parentElement === list).forEach((li, i) => {
          const timeline = gsap.timeline({ scrollTrigger: once(li), delay: opening(li) ? i * 0.1 : 0 });
          timeline.from(li, { opacity: 0, y: 28, duration: 0.6, ease: 'power2.out' })
            .from(li.querySelector('svg path'), { strokeDashoffset: 1, duration: 0.6 }, 0.2)
            .from(li.querySelector('i'), { scaleX: 0, duration: 0.8, ease: 'power2.inOut' }, 0.15);
        });
      });

      all('[data-zoom]').forEach((el) => gsap.fromTo(el, { scale: 1 }, { scale: 1.16, ease: 'none', scrollTrigger: through(el.parentElement!) }));
      all('[data-drift]').forEach((el) => {
        const d = Number(el.dataset.drift) || 8;
        gsap.fromTo(el, { yPercent: -d }, { yPercent: d, ease: 'none', scrollTrigger: through(el.parentElement!) });
      });
      all('[data-grow]').forEach((el) => gsap.from(el.querySelectorAll('i'), { scaleX: 0, transformOrigin: 'left', duration: 1, stagger: 0.05, ease: 'power2.out', scrollTrigger: once(el) }));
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
