'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Entrance motion for [data-reveal] ("up", "mask" or "line") elements and light parallax for [data-parallax].
 * Nothing is ever hidden by CSS: an element is animated only at the moment it scrolls into view,
 * so if this script fails the page is simply static.
 */
export default function Reveal() {
  const path = usePathname();

  // the light on glass buttons follows the pointer
  useEffect(() => {
    const light = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('.btn');
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - box.left}px`);
      el.style.setProperty('--y', `${e.clientY - box.top}px`);
    };
    addEventListener('pointermove', light, { passive: true });
    return () => removeEventListener('pointermove', light);
  }, []);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver((entries) => {
      let order = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const mask = el.dataset.reveal === 'mask';
        if (el.dataset.reveal === 'words') {
          el.querySelectorAll('[data-w]').forEach((w, i) => w.animate([{ transform: 'translateY(115%) rotate(4deg)' }, { transform: 'none' }], { duration: 850, delay: i * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }));
          el.querySelectorAll('[data-line]').forEach((l, i) => l.animate([{ backgroundSize: '0% 3px' }, { backgroundSize: '100% 3px' }], { duration: 900, delay: 700 + i * 200, easing: 'ease-out', fill: 'backwards' }));
          continue;
        }
        if (el.dataset.reveal === 'line') {
          el.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 1800, easing: 'ease-out', fill: 'backwards' });
          continue;
        }
        el.animate(
          mask
            ? [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }]
            : [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
          { duration: mask ? 900 : 700, delay: order++ * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
        );
      }
    });
    // Only what is still below the screen; what is already visible stays as it is.
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
    });

    const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
    const wide = matchMedia('(min-width: 801px)');
    const move = () => layers.forEach((l) => {
      l.style.transform = wide.matches ? `translateY(${Math.min(scrollY, innerHeight) * 0.12}px)` : '';
    });
    addEventListener('scroll', move, { passive: true });
    move();

    return () => {
      io.disconnect();
      removeEventListener('scroll', move);
    };
  }, [path]);
  return null;
}
