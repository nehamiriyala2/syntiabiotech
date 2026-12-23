'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * The site's one scroll-reveal: page headings rise into place, pictures fade in softly,
 * [data-reveal] ("up", "mask", "line" or "words") elements animate, and [data-parallax] drifts.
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

    // On a real network a picture can arrive after its reveal has already played, so the fade ran
    // on an empty box and the photo then popped in. Each reveal is held on its first frame until
    // the pictures inside it have loaded (or 4s have passed, so nothing can stay hidden).
    const loaded = (el: Element) => {
      const imgs = el instanceof HTMLImageElement ? [el] : [...el.querySelectorAll('img')];
      if (imgs.every((i) => i.complete)) return null;
      return Promise.race([
        Promise.all(imgs.map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); })),
        new Promise((done) => setTimeout(done, 4000)),
      ]);
    };
    const play = (el: Element, frames: Keyframe[], timing: KeyframeAnimationOptions) => {
      const anim = el.animate(frames, timing);
      const wait = loaded(el);
      if (wait) { anim.pause(); wait.then(() => anim.play()); }
    };
    // start fetching a lazy picture well before it scrolls into view
    const near = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        near.unobserve(e.target);
        const imgs = e.target instanceof HTMLImageElement ? [e.target] : e.target.querySelectorAll('img');
        imgs.forEach((i) => { i.loading = 'eager'; });
      }
    }, { rootMargin: '900px 0px' });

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
        // translate and scale are separate from transform, so hover and layout transforms survive
        if (el.tagName === 'H2' && !el.dataset.reveal) {
          play(el, [{ opacity: 0, translate: '0 36px' }, { opacity: 1, translate: '0 0' }], { duration: 850, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
          continue;
        }
        if (el.tagName === 'IMG') {
          play(el, [{ opacity: 0, scale: '1.05' }, { opacity: 1, scale: '1' }], { duration: 1100, easing: 'ease-out', fill: 'backwards' });
          continue;
        }
        if (el.dataset.reveal === 'line') {
          play(el, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 1800, easing: 'ease-out', fill: 'backwards' });
          continue;
        }
        play(el,
          mask
            ? [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }]
            : [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
          { duration: mask ? 900 : 700, delay: order++ * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
        );
      }
    });
    // Only what is still below the screen; what is already visible stays as it is.
    // Pinned picture stacks run their own transitions, so they are left alone.
    document.querySelectorAll('[data-reveal], main h2, main img').forEach((el) => {
      if (!el.hasAttribute('data-reveal') && el.closest('.ab-stage, .ab-frame, .ab-rail, .hm-deck, [data-reveal]')) return;
      if (el.getBoundingClientRect().top > innerHeight) { io.observe(el); near.observe(el); }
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
      near.disconnect();
      removeEventListener('scroll', move);
    };
  }, [path]);
  return null;
}
