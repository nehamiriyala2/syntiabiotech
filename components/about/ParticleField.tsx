'use client';

import { useEffect, useRef } from 'react';

const COLORS = ['#e3bd63', '#e3bd63', '#f6ecd9', '#d8454c'];

/** A repeatable pseudo-random number from 0 to 1. */
const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * A canvas of particles that drift and link up like molecules.
 * It stops drawing when off screen, and holds still if the visitor asks for reduced motion.
 */
export default function ParticleField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0, h = 0, raf = 0, time = 0, visible = false;
    let dots: { x: number; y: number }[] = [];
    const mouse = { x: -999, y: -999 };

    const draw = () => {
      const moving = !still.matches;
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d, i) => {
        const sway = moving ? 26 : 0;
        const tx = rand(i, 20) * w + Math.sin(time * (0.25 + rand(i, 22) * 0.4) + i) * sway;
        const ty = rand(i, 21) * h + Math.cos(time * (0.2 + rand(i, 23) * 0.4) + i) * sway;
        const dx = tx - mouse.x, dy = ty - mouse.y, near = Math.max(0, 1 - Math.hypot(dx, dy) / 160);
        d.x += (tx + dx * near * 0.5 - d.x) * (moving ? 0.06 : 1);
        d.y += (ty + dy * near * 0.5 - d.y) * (moving ? 0.06 : 1);
      });
      // bonds between near neighbours
      ctx.lineWidth = 1;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dist = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y);
          if (dist > 130) continue;
          ctx.strokeStyle = `rgba(227,189,99,${(1 - dist / 130) * 0.3})`;
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
      }
      dots.forEach((d, i) => {
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.2 + rand(i, 25) * 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = () => {
      time += 0.016;
      draw();
      raf = visible && !still.matches ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (still.matches) draw();
      else if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 16000));
      if (dots.length !== count) dots = Array.from({ length: count }, (_, i) => ({ x: rand(i, 20) * w, y: rand(i, 21) * h }));
      draw();
    };

    const point = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };

    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    io.observe(canvas);
    still.addEventListener('change', start);
    addEventListener('pointermove', point, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      still.removeEventListener('change', start);
      removeEventListener('pointermove', point);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
