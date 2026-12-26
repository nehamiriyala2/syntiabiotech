'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { DEMOS } from './demos';
import { paint, scatter, stageAt } from './paint';

/**
 * The picture that stays beside a product while its text scrolls past. Products with a
 * demonstration get the cleaning drawn over the photo, following the scroll or the slider;
 * the others get a slow studio reveal.
 */
export default function Stage({ slug, image, alt, eager }: { slug: string; image: string; alt: string; eager?: boolean }) {
  const demo = DEMOS[slug];
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLInputElement>(null);
  const render = useRef<(p: number) => void>(() => {});
  const held = useRef(false);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const el = root.current!;
    const chapter = el.closest<HTMLElement>('.chapter')!;
    gsap.registerPlugin(ScrollTrigger);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!demo) {
      if (still) return;
      const mm = gsap.context(() => {
        const trigger = { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: true };
        gsap.fromTo(el.querySelector('img'), { scale: 1.18, yPercent: -3 }, { scale: 1.02, yPercent: 3, ease: 'none', scrollTrigger: trigger });
        gsap.fromTo(el.querySelector('.stage-sheen'), { xPercent: -130 }, { xPercent: 230, ease: 'none', scrollTrigger: { ...trigger, start: 'top 75%', end: 'center 20%' } });
      }, el);
      return () => mm.revert();
    }

    const c = canvas.current!;
    const ctx = c.getContext('2d')!;
    const blobs = scatter(slug.split('').reduce((n, ch) => n * 31 + ch.charCodeAt(0), 7) % 99991 || 1, demo.soil === 'smudge' ? 9 : 24);
    let p = still ? 0.5 : 0;
    let live = false;
    let shown = demo;
    // the residue area is given on the photo (800 x 840); follow it through the cover crop
    const fit = () => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (!w || !h) return;
      const k = Math.max(w / 800, h / 840);
      const [ax, ay, aw, ah] = demo.area;
      const left = Math.max((ax * 800 * k - (800 * k - w) / 2) / w, 0);
      const top = Math.max((ay * 840 * k - (840 * k - h) / 2) / h, 0);
      const right = Math.min(((ax + aw) * 800 * k - (800 * k - w) / 2) / w, 1);
      const bottom = Math.min(((ay + ah) * 840 * k - (840 * k - h) / 2) / h, 1);
      shown = { ...demo, area: [left, top, right - left, bottom - top] };
    };
    const draw = () => {
      if (!live) return;
      paint(ctx, c.clientWidth, c.clientHeight, shown, blobs, p);
    };
    render.current = (next: number) => {
      p = next;
      setStage(stageAt(demo, p));
      if (bar.current) bar.current.value = String(Math.round(p * 100));
      draw();
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fit();
      draw();
    };
    const resize = new ResizeObserver(() => { if (live) size(); });
    resize.observe(c);
    // the drawing surface is only held while the product is near the screen
    const near = new IntersectionObserver(([e]) => {
      live = e.isIntersecting;
      if (live) size();
      else { c.width = 0; c.height = 0; }
    }, { rootMargin: '300px 0px' });
    near.observe(el);

    const trigger = still ? null : ScrollTrigger.create({
      trigger: chapter,
      start: 'top 45%',
      end: 'bottom bottom',
      onUpdate: (self) => { held.current = false; render.current(self.progress); },
      onRefresh: (self) => { if (!held.current) render.current(self.progress); },
    });
    render.current(trigger ? trigger.progress : p);
    return () => { trigger?.kill(); resize.disconnect(); near.disconnect(); };
  }, [demo, slug]);

  return (
    <div className="stage" ref={root}>
      <div className="stage-frame">
        <img src={image} alt={alt} width="800" height="840" loading={eager ? 'eager' : 'lazy'} />
        {demo ? <canvas ref={canvas} aria-hidden="true" /> : <span className="stage-sheen" aria-hidden="true" />}
      </div>
      {demo ? (
        <div className="stage-note">
          <p><b>{stage + 1}/{demo.stages.length}</b> {demo.stages[stage]}</p>
          <input ref={bar} type="range" min="0" max="100" defaultValue="0" aria-label={`Move through the ${slug} demonstration`}
            aria-valuetext={demo.stages[stage]} onChange={(e) => { held.current = true; render.current(Number(e.target.value) / 100); }} />
          <small>Illustrative demonstration, not a test result. Photo is not the product packaging.</small>
        </div>
      ) : (
        <div className="stage-note"><small>Illustrative photo, not the product packaging.</small></div>
      )}
    </div>
  );
}
