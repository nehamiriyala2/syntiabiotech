'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * The site's one scroll-reveal: page headings rise into place, pictures fade in softly,
 * [data-reveal] elements animate, and [data-parallax] drifts (its value is the speed).
 * Kinds: up, mask, line, words (headings); left, right (slide); text (words one by one,
 * with data-from="left|right"); zoom (pictures); arch (rises inside its frame);
 * card (lifts in, then its numeral, icon and tags follow); num (labels and numbers).
 * Nothing is ever hidden by CSS: only this script holds or animates an element,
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
        const kind = el.dataset.reveal;
        const ease = 'cubic-bezier(.2,.7,.2,1)';
        const delay = Math.min(order, 6) * 90;
        const far = innerWidth < 700 ? 20 : 40;
        const slide = (from?: string) => (from === 'left' ? -far : from === 'right' ? far : 0);
        const enterFrom = (node: Element, start: Keyframe, duration: number, after = 0) =>
          play(node, [{ opacity: 0, ...start }, { opacity: 1, translate: '0 0', scale: '1' }], { duration, delay: delay + after, easing: ease, fill: 'backwards' });
        if (kind === 'left' || kind === 'right') { enterFrom(el, { translate: `${slide(kind)}px 0` }, 850); order++; continue; }
        if (kind === 'num') { enterFrom(el, { translate: '-14px 0', scale: '.86' }, 650, 150); order++; continue; }
        if (kind === 'text') {
          enterFrom(el, { translate: `${slide(el.dataset.from)}px 0` }, 800);
          el.querySelectorAll('[data-w]').forEach((w, i) => w.animate([{ opacity: 0, translate: '0 .6em' }, { opacity: 1, translate: '0 0' }], { duration: 500, delay: delay + 120 + i * 20, easing: ease, fill: 'backwards' }));
          order++;
          continue;
        }
        if (kind === 'zoom') {
          enterFrom(el, { scale: '.93' }, 900);
          el.querySelector('img')?.animate([{ scale: '1.14' }, { scale: '1' }], { duration: 1400, delay, easing: ease, fill: 'backwards' });
          order++;
          continue;
        }
        if (kind === 'arch' && el.firstElementChild) {
          play(el.firstElementChild, [{ clipPath: 'inset(100% 0 0 0)', translate: '0 30px' }, { clipPath: 'inset(0% 0 0 0)', translate: '0 0' }], { duration: 900, delay, easing: ease, fill: 'backwards' });
          order++;
          continue;
        }
        if (kind === 'card') {
          // cards take turns coming from below and from above
          const turn = [...el.parentElement!.children].indexOf(el) % 2 ? -28 : 36;
          enterFrom(el, { translate: `0 ${turn}px`, scale: '.96' }, 800);
          el.querySelectorAll(':scope b, :scope svg, :scope ul li').forEach((part, i) => part.animate([{ opacity: 0, translate: '0 10px', scale: '.8' }, { opacity: 1, translate: '0 0', scale: '1' }], { duration: 500, delay: delay + 350 + i * 90, easing: ease, fill: 'backwards' }));
          order++;
          continue;
        }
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
    // Pinned picture stacks run their own transitions, so they are left alone.
    const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal], main h2, main img')]
      .filter((el) => el.hasAttribute('data-reveal') || !el.closest('.ab-stage, .ab-frame, .ab-rail, .hm-deck, [data-reveal]'));

    // About replays its reveals in both scroll directions, including after a refresh part-way down.
    // Each element is held on its first frame, played when well inside the screen, and rewound
    // only after it has left the screen altogether, so nothing blinks while it is being read.
    const held = new Map<Element, Animation>();
    let order = 0;
    const enter = new IntersectionObserver((entries) => {
      order = 0;
      for (const e of entries) {
        const anim = held.get(e.target);
        if (!e.isIntersecting || !anim || anim.playState !== 'paused') continue;
        anim.effect?.updateTiming({ delay: order++ * 90 });
        const wait = loaded(e.target);
        if (wait) wait.then(() => anim.play());
        else anim.play();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    const leave = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const anim = held.get(e.target);
        if (e.isIntersecting || !anim) continue;
        anim.pause();
        anim.currentTime = 0;
      }
    });

    if (document.querySelector('main.ab')) {
      for (const el of targets) {
        const kind = el.dataset.reveal;
        // A fully clipped element never counts as "in view", so the mask clips the picture
        // inside the frame, while the frame itself is what is watched.
        const moving = kind === 'mask' ? el.querySelector('img') ?? el : el;
        const frames: Keyframe[] = kind === 'mask' ? [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }]
          : el.tagName === 'IMG' ? [{ opacity: 0, scale: '1.05' }, { opacity: 1, scale: '1' }]
          : [{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }];
        const anim = moving.animate(frames, { duration: kind === 'mask' || el.tagName === 'IMG' ? 1000 : 750, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        // what is already on screen stays as it is, so nothing flashes
        const box = el.getBoundingClientRect();
        if (box.bottom > 0 && box.top < innerHeight) anim.finish();
        else { anim.pause(); anim.currentTime = 0; }
        held.set(el, anim);
        enter.observe(el);
        leave.observe(el);
        near.observe(el);
      }
    } else {
      // Elsewhere each reveal plays once, for what is still below the screen.
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) { io.observe(el); near.observe(el); }
      });
    }
    // never print a held, invisible block
    const showAll = () => held.forEach((a) => a.finish());
    addEventListener('beforeprint', showAll);

    const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
    const wide = matchMedia('(min-width: 801px)');
    const move = () => layers.forEach((l) => {
      l.style.transform = wide.matches ? `translateY(${Math.min(scrollY, innerHeight) * (Number(l.dataset.parallax) || 0.12)}px)` : '';
    });
    addEventListener('scroll', move, { passive: true });
    move();

    return () => {
      io.disconnect();
      near.disconnect();
      enter.disconnect();
      leave.disconnect();
      held.forEach((a) => a.cancel());
      removeEventListener('beforeprint', showAll);
      removeEventListener('scroll', move);
    };
  }, [path]);
  return null;
}
