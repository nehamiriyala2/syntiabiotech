'use client';

import gsap from 'gsap';
import { useEffect, useRef } from 'react';

const TINTS = ['116,214,190', '122,170,235', '222,196,128'];
/** the same "random" layout on every visit */
export const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

/** Slowly drifting microbes (rods and cocci) and small molecules. Draws only while on screen. */
export default function Particles({ count = 34, molecules = 6 }: { count?: number; molecules?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const rand = seeded(91);
    const bodies = Array.from({ length: count + molecules }, (_, i) => ({
      mol: i >= count,
      rod: rand() > 0.55,
      x: rand(), y: rand(), r: 3 + rand() * 9, a: rand() * 6.28,
      vx: (rand() - 0.5) * 0.012, vy: -0.004 - rand() * 0.01, spin: (rand() - 0.5) * 0.25,
      tint: TINTS[Math.floor(rand() * TINTS.length)],
      alpha: 0.18 + rand() * 0.4,
    }));
    let w = 0;
    let h = 0;
    const size = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(gsap.ticker.time);
    };
    const wrap = (v: number) => ((v % 1) + 1) % 1;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const small = w < 700 ? 0.7 : 1;
      for (const b of bodies) {
        const x = wrap(b.x + b.vx * t) * (w + 80) - 40;
        const y = wrap(b.y + b.vy * t) * (h + 80) - 40;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(b.a + b.spin * t);
        ctx.strokeStyle = `rgba(${b.tint},${b.alpha})`;
        ctx.fillStyle = `rgba(${b.tint},${b.alpha * 0.28})`;
        ctx.lineWidth = 1.2;
        const r = b.r * small;
        if (b.mol) {
          const ring = Array.from({ length: 6 }, (_, k) => [Math.cos((k * Math.PI) / 3) * r * 2.4, Math.sin((k * Math.PI) / 3) * r * 2.4]);
          ctx.beginPath();
          ring.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
          ctx.closePath();
          ctx.moveTo(ring[0][0], ring[0][1]);
          ctx.lineTo(ring[0][0] * 1.9, ring[0][1] * 1.9);
          ctx.stroke();
          for (const [px, py] of [...ring, [ring[0][0] * 1.9, ring[0][1] * 1.9]]) {
            ctx.beginPath();
            ctx.arc(px, py, r * 0.42, 0, 6.29);
            ctx.fillStyle = `rgba(${b.tint},${b.alpha})`;
            ctx.fill();
          }
        } else {
          ctx.beginPath();
          if (b.rod) ctx.roundRect(-r * 2, -r * 0.7, r * 4, r * 1.4, r * 0.7);
          else ctx.arc(0, 0, r, 0, 6.29);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(r * 0.3, -r * 0.1, r * 0.28, 0, 6.29);
          ctx.stroke();
        }
        ctx.restore();
      }
    };
    const resize = new ResizeObserver(size);
    resize.observe(canvas);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const see = new IntersectionObserver(([e]) => {
      gsap.ticker.remove(draw);
      if (e.isIntersecting && !still) gsap.ticker.add(draw);
    });
    see.observe(canvas);
    return () => { resize.disconnect(); see.disconnect(); gsap.ticker.remove(draw); };
  }, [count, molecules]);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
