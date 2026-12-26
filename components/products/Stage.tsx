'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { DEMOS } from './demos';
import { paint, scatter, stageAt } from './paint';

/**
 * A product's demonstration, drawn over (or from) its photo and moved by the scroll in both
 * directions, or by the slider. In a "story" the five explanations sit beside it and change with
 * the stage; in a catalogue row only the stage's title is shown.
 */
export default function Stage({ slug, image, alt, story }: { slug: string; image: string; alt: string; story?: boolean }) {
  const demo = DEMOS[slug];
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const bar = useRef<HTMLInputElement>(null);
  const render = useRef<(p: number) => void>(() => {});
  const held = useRef(false);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const el = root.current!;
    const track = el.closest<HTMLElement>('[data-story]')!;
    gsap.registerPlugin(ScrollTrigger);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = canvas.current!;
    const img = photo.current!;
    const ctx = c.getContext('2d')!;
    const blobs = scatter(slug.split('').reduce((n, ch) => n * 31 + ch.charCodeAt(0), 7) % 99991 || 1, demo.soil === 'smudge' ? 9 : 24);
    let p = still ? 0.8 : 0;
    let live = false;
    let shown = demo;
    // the area is given on the photo (800 x 840); follow it through the cover crop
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
      if (live) paint(ctx, c.clientWidth, c.clientHeight, shown, blobs, p, img);
    };
    render.current = (next: number) => {
      p = next;
      setStage(stageAt(demo, p));
      if (bar.current) bar.current.value = String(Math.round(p * 100));
      draw();
    };
    const size = () => {
      // water is soft-edged: beyond 1.5 the extra pixels cost speed and show nothing
      const dpr = Math.min(devicePixelRatio, 1.5);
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
    // the water bends the photo behind it and fragrance draws it outright: draw again once it is here
    img.addEventListener('load', draw);
    if (demo.fragrance) img.loading = 'eager';
    if (img.complete) draw();

    const trigger = still ? null : ScrollTrigger.create({
      trigger: track,
      start: story ? 'top 81px' : 'top 65%',
      end: story ? 'bottom bottom' : 'center 42%',
      onUpdate: (self) => { held.current = false; render.current(self.progress); },
      onRefresh: (self) => { if (!held.current) render.current(self.progress); },
    });
    render.current(trigger ? trigger.progress : p);
    return () => { img.removeEventListener('load', draw); trigger?.kill(); resize.disconnect(); near.disconnect(); };
  }, [demo, slug, story]);

  return (
    <div className={`stage${story ? ' stage-story' : ''}`} ref={root}>
      <div className="stage-frame">
        <img ref={photo} src={image} alt={alt} width="1200" height="1260" loading={story ? 'eager' : 'lazy'} />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="stage-note">
        {story ? (
          <ol className="stage-steps">
            {demo.stages.map(([title, note], i) => (
              <li key={title} className={i === stage ? 'on' : ''}>
                <small>Stage {i + 1} of {demo.stages.length}</small>
                <h3>{title}</h3>
                <p>{note}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p><b>{stage + 1}/{demo.stages.length}</b> {demo.stages[stage][0]}</p>
        )}
        {story && <div className="stage-dots" aria-hidden="true">{demo.stages.map(([t], i) => <i key={t} className={i <= stage ? 'on' : ''} />)}</div>}
        <input ref={bar} type="range" min="0" max="100" defaultValue="0" aria-label="Move through the demonstration"
          aria-valuetext={demo.stages[stage][0]} onChange={(e) => { held.current = true; render.current(Number(e.target.value) / 100); }} />
        <small className="stage-caveat">Illustrative demonstration, not a test result. Photo is not the product packaging.</small>
      </div>
    </div>
  );
}
