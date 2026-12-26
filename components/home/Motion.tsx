'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Home page scroll motion. Without this script, or with reduced motion, everything is simply shown. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // industries: the cards rise one after another
      gsap.set('.hm-ind li', { opacity: 0, y: 48 });
      ScrollTrigger.batch('.hm-ind li', {
        start: 'top 85%',
        once: true,
        onEnter: (cards) => gsap.to(cards, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.14, clearProps: 'transform,opacity' }),
      });

      // why choose us: the line draws with the scroll and lights each step it reaches
      const why = document.querySelector('.hm-why-track');
      if (!why) return;
      why.classList.add('is-drawing');
      gsap.fromTo('.hm-why-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: why, start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } });
      why.querySelectorAll('li').forEach((step) => ScrollTrigger.create({
        trigger: step,
        start: 'top 65%',
        onEnter: () => step.classList.add('is-lit'),
        onLeaveBack: () => step.classList.remove('is-lit'),
      }));
      return () => why.classList.remove('is-drawing');
    });
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);
    return () => {
      removeEventListener('load', refresh);
      media.revert();
    };
  }, []);
  return null;
}
