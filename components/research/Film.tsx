'use client';

import { MutableRefObject, ReactNode, useEffect, useRef, useState } from 'react';
import type { createScene } from './scene3d';

type Scene = ReturnType<typeof createScene>;
const load = () => import('./scene3d'); // three.js is fetched only when this section comes near
const wide = () => innerWidth > 800;

/** The pinned scene: follows the scroll progress, and draws only while it is on screen. */
export default function Film({ progress, label, onFail }: { progress: MutableRefObject<number>; label: string; onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [tags, setTags] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    const el = box.current!;
    let scene: Scene | null = null;
    let frame = 0;
    let gone = false;
    let seen = false;
    let p = progress.current;
    let last = 0;
    let slow = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      // ease towards the scroll position, so a jump of the wheel is still a movement
      const gap = progress.current - p;
      p += Math.abs(gap) > 0.0005 ? gap * Math.min((now - last) / 120, 1) : gap;
      // a run of slow frames lowers the resolution a step
      slow = now - last > 30 ? slow + 1 : Math.max(slow - 2, 0);
      if (slow > 20) { slow = 0; scene!.soften(); }
      last = now;
      const taken: [number, number, number, number][] = [];
      for (const t of scene!.render(p, now / 1000)) {
        const tag = el.querySelector<HTMLElement>(`[data-tag="${t.id}"]`);
        if (!tag) continue;
        tag.classList.toggle('on', t.on);
        // kept inside the frame
        const w = tag.offsetWidth;
        const h = tag.offsetHeight;
        const x = Math.min(Math.max(t.x - w / 2, 6), el.clientWidth - w - 6);
        let y = Math.min(Math.max(t.y - h / 2, 4), el.clientHeight - h - 4);
        // a label that would cover an earlier one moves above it
        if (t.on) {
          for (const [bx, by, bw, bh] of taken) if (x < bx + bw && x + w > bx && y < by + bh && y + h > by) y = by - h - 3;
          taken.push([x, y, w, h]);
        }
        tag.style.translate = `${x}px ${y}px`;
      }
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (seen && scene) { last = performance.now(); frame = requestAnimationFrame(loop); }
    };
    const size = new ResizeObserver(() => { if (scene && el.clientWidth) scene.resize(el.clientWidth, el.clientHeight); });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      load().then(({ createScene, LABELS }) => {
        if (gone) return;
        scene = createScene(canvas.current!, wide());
        setTags(LABELS);
        scene.resize(el.clientWidth, el.clientHeight);
        size.observe(el);
        view.observe(el);
      }).catch((error) => { console.warn('3D scene unavailable', error); if (!gone) onFail(); });
    }, { rootMargin: '1200px 0px' });
    near.observe(el);
    return () => { gone = true; cancelAnimationFrame(frame); near.disconnect(); view.disconnect(); size.disconnect(); scene?.dispose(); };
    // onFail only ever switches to the drawings, so the first one given is enough
  }, [progress]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="sci3d" ref={box} role="img" aria-label={label}>
      <canvas ref={canvas} />
      {tags.map((t) => <span key={t.id} data-tag={t.id} aria-hidden="true">{t.text}</span>)}
    </div>
  );
}

/** With reduced motion or a very short screen: one still of each stage, rendered once. */
export function Stills({ labels, drawing, text }: { labels: string[]; drawing: (i: number) => ReactNode; text: (i: number) => ReactNode }) {
  const [shots, setShots] = useState<string[]>([]);
  useEffect(() => {
    let gone = false;
    load().then(({ createScene }) => {
      if (gone) return;
      const canvas = document.createElement('canvas');
      const scene = createScene(canvas, false);
      scene.resize(720, 450);
      setShots(labels.map((_, i) => { scene.render(i + 0.93, 1); return canvas.toDataURL('image/jpeg', 0.86); }));
      scene.dispose();
    }).catch(() => {});
    return () => { gone = true; };
  }, [labels.length]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ol className="cards cards-3 stills">
      {labels.map((label, i) => (
        <li key={label} className="card pad">
          {shots[i] ? <img src={shots[i]} alt={label} width="720" height="450" /> : drawing(i)}
          {text(i)}
        </li>
      ))}
    </ol>
  );
}
