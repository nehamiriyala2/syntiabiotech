'use client';

import { useEffect, useRef } from 'react';
import { seg, type Store } from './timeline';

// Phones and weak devices: the same film, pre-rendered from the 3D scene, so no three.js is loaded.
const COUNT = 120;
// Where the logo ring sits inside each 720x1280 frame, as fractions of frame width / height.
const RING = { x: 0.5004, y: 0.3938, r: 0.1793 };
const src = (i: number) => `/hero/seq/${String(i).padStart(3, '0')}.webp`;

export default function Frames({ store, onReady }: { store: Store; onReady: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext('2d')!;
    const images: HTMLImageElement[] = [];
    let alive = true;
    let drawn = '';

    const draw = () => {
      const want = Math.round(store.p * (COUNT - 1));
      // Nearest frame that has arrived.
      let img: HTMLImageElement | undefined;
      for (let d = 0; d < COUNT && !img; d++) img = images[want - d] ?? images[want + d];
      if (!img) return;

      const key = `${img.src}|${store.p}|${c.clientWidth}x${c.clientHeight}|${store.emblem.r}`;
      if (key === drawn) return;
      drawn = key;

      const dpr = Math.min(devicePixelRatio, 2);
      const w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const cover = Math.max(w / img.width, h / img.height);
      // At the end, slide the rendered ring exactly under the SVG logo.
      const m = seg(store.p, 0.81, 0.93);
      const match = store.emblem.r / (RING.r * img.width);
      const k = cover + (match - cover) * m;
      const fx = RING.x * img.width, fy = RING.y * img.height;
      const x0 = (w - img.width * cover) / 2 + fx * cover;
      const y0 = (h - img.height * cover) / 2 + fy * cover;
      const x = x0 + (w / 2 + store.emblem.x - x0) * m;
      const y = y0 + (h / 2 + store.emblem.y - y0) * m;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#16090B';
      ctx.fillRect(0, 0, w, h);
      // Fade to flat wine behind the finished logo, so no frame edge shows.
      ctx.globalAlpha = 1 - seg(store.p, 0.93, 0.975);
      ctx.drawImage(img, x - fx * k, y - fy * k, img.width * k, img.height * k);
      ctx.globalAlpha = 1;
    };

    // Coarse to fine: every 8th frame after the page loads, the rest once the visitor starts to move.
    const all = Array.from({ length: COUNT }, (_, i) => i);
    const coarse = all.filter((i) => i % 8 === 0);
    const fine = [4, 2, 1].flatMap((step) => all.filter((i) => i % step === 0 && i % (step * 2) !== 0));
    const fetchFrames = (queue: number[]) => {
      const i = queue.shift();
      if (!alive || i === undefined) return;
      const img = new Image();
      img.onload = () => {
        if (!alive) return;
        images[i] = img;
        if (i === 0) onReady();
        draw();
        fetchFrames(queue);
      };
      img.onerror = () => fetchFrames(queue);
      img.src = src(i);
    };
    const run = (queue: number[]) => { for (let n = 0; n < 4; n++) fetchFrames(queue); };

    store.invalidate = draw;
    const start = () => run(coarse);
    if (document.readyState === 'complete') start();
    else addEventListener('load', start, { once: true });
    const events = ['scroll', 'touchstart', 'pointerdown', 'keydown', 'wheel'] as const;
    const more = () => {
      events.forEach((e) => removeEventListener(e, more));
      run(fine);
    };
    events.forEach((e) => addEventListener(e, more, { passive: true }));

    return () => {
      alive = false;
      removeEventListener('load', start);
      events.forEach((e) => removeEventListener(e, more));
      store.invalidate = undefined;
    };
  }, [store, onReady]);

  return <canvas ref={canvas} aria-hidden className="h-full w-full" />;
}
