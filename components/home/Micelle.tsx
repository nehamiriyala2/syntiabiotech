'use client';

import { useEffect, useRef } from 'react';

// A micelle in three dimensions: biosurfactant molecules with their water-loving heads outward and
// oil-loving tails turned in around a droplet of oil, inside the gold ring of the Synthia logo.
// Drawn on a canvas so it can turn in depth. Colours are the three theme colours.

const COUNT = 96;
// molecules spread evenly over a sphere (golden-angle spiral)
const POINTS = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
});

type RGB = [number, number, number];
const hex = (v: string, fallback: string): RGB => {
  const s = /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim() : fallback;
  return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)) as RGB;
};
const mix = (a: RGB, b: RGB, t: number, alpha = 1) => `rgba(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')},${alpha})`;
const ease = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;

export default function Micelle({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const hold = useRef(paused);
  const wake = useRef(() => {});

  useEffect(() => {
    hold.current = paused;
    wake.current();
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const wine = hex(css.getPropertyValue('--maroon'), '#7a0e19');
    const gold = hex(css.getPropertyValue('--gold'), '#c29a3d');
    const cream = hex(css.getPropertyValue('--cream'), '#f6ebd5');
    const black: RGB = [0, 0, 0];

    const sphere = (size: number, stops: [number, string][]) => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d')!;
      const fill = g.createRadialGradient(size * 0.37, size * 0.32, size * 0.02, size / 2, size / 2, size / 2);
      stops.forEach(([at, colour]) => fill.addColorStop(at, colour));
      g.fillStyle = fill;
      g.beginPath();
      g.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      g.fill();
      return c;
    };
    const head = sphere(96, [[0, mix(cream, cream, 0)], [0.16, mix(wine, cream, 0.6)], [0.45, mix(wine, cream, 0.16)], [0.85, mix(wine, black, 0.22)], [1, mix(wine, gold, 0.45)]]);
    const oil = sphere(512, [[0, mix(cream, cream, 0)], [0.2, mix(gold, cream, 0.6)], [0.55, mix(gold, cream, 0.05)], [0.86, mix(gold, wine, 0.45)], [1, mix(gold, wine, 0.2, 0.9)]]);

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0, raf = 0, time = 0, last = 0, visible = true;
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };

    // a tilted ring around the micelle, drawn in two halves so it passes behind and in front
    const orbit = (R: number, tilt: number, turn: number, front: boolean, bead: number) => {
      ctx.save();
      ctx.rotate(tilt);
      ctx.strokeStyle = mix(gold, cream, front ? 0.35 : 0, front ? 0.75 : 0.28);
      ctx.lineWidth = w * 0.0022;
      ctx.beginPath();
      ctx.ellipse(0, 0, R, R * turn, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
      ctx.stroke();
      const a = bead % (Math.PI * 2);
      if ((Math.sin(a) >= 0) === front) {
        ctx.shadowColor = mix(gold, cream, 0.3);
        ctx.shadowBlur = w * 0.03;
        ctx.fillStyle = mix(gold, cream, 0.75);
        ctx.beginPath();
        ctx.arc(Math.cos(a) * R, Math.sin(a) * R * turn, w * 0.008, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const draw = () => {
      if (!w) return;
      const t = still.matches ? 30 : time;
      const intro = still.matches ? 1 : ease(t / 2.2);
      const R = w * 0.335 * (1 + Math.sin(t * 0.9) * 0.012);
      ctx.clearRect(0, 0, w, w);
      ctx.save();
      ctx.translate(w / 2, w / 2);

      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.5);
      glow.addColorStop(0, mix(gold, cream, 0.2, 0.34));
      glow.addColorStop(0.55, mix(wine, gold, 0.3, 0.22));
      glow.addColorStop(1, mix(wine, gold, 0.3, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(-w / 2, -w / 2, w, w);

      // the logo's gold ring, and a fine measured ring inside it
      const ring = ctx.createLinearGradient(-w / 2, -w / 2, w / 2, w / 2);
      [mix(gold, black, 0.3), mix(gold, cream, 0.7), mix(gold, black, 0.1), mix(gold, cream, 0.55)].forEach((c, i) => ring.addColorStop(i / 3, c));
      ctx.strokeStyle = ring;
      ctx.lineWidth = w * 0.008;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.47, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * intro);
      ctx.stroke();
      ctx.strokeStyle = mix(gold, cream, 0.2, 0.4);
      ctx.lineWidth = 1;
      ctx.setLineDash([1, w * 0.018]);
      ctx.lineDashOffset = -t * 6;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.445, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      orbit(w * 0.43, -0.42, 0.34, false, t * 0.5);
      orbit(w * 0.405, 0.62, 0.22, false, -t * 0.36 + 2);

      const spin = t * 0.16 + lean.x * 0.7, tip = 0.34 + Math.sin(t * 0.23) * 0.14 + lean.y * 0.5;
      const molecules = POINTS.map(([px, py, pz], i) => {
        const x = px * Math.cos(spin) + pz * Math.sin(spin), z0 = pz * Math.cos(spin) - px * Math.sin(spin);
        const y = py * Math.cos(tip) - z0 * Math.sin(tip), z = py * Math.sin(tip) + z0 * Math.cos(tip);
        // on the way in, molecules gather from further out, one after another
        const arrive = still.matches ? 1 : ease((t - 0.2 - (i % 24) * 0.04) / 1.6);
        return { x, y, z, i, arrive };
      }).sort((a, b) => a.z - b.z);

      const paint = (m: (typeof molecules)[number]) => {
        const depth = (m.z + 1) / 2, scale = 1 / (1 - m.z * 0.16);
        const far = 1 + (1 - m.arrive) * 0.7;
        const at = (k: number, side = 0) => [(m.x * k - m.y * side) * R * far * scale, (m.y * k + m.x * side) * R * far * scale] as const;
        const wag = Math.sin(t * 2 + m.i) * 0.04;
        ctx.globalAlpha = (0.42 + depth * 0.58) * m.arrive;
        ctx.strokeStyle = mix(gold, cream, depth * 0.45);
        ctx.lineWidth = w * 0.0052 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(...at(0.96));
        ctx.bezierCurveTo(...at(0.84, 0.07 + wag), ...at(0.72, -0.07 - wag), ...at(0.56, wag));
        ctx.stroke();
        const size = w * 0.047 * scale * (0.8 + depth * 0.2), [hx, hy] = at(1);
        ctx.drawImage(head, hx - size / 2, hy - size / 2, size, size);
        ctx.globalAlpha = 1;
      };

      molecules.filter((m) => m.z < 0).forEach(paint);
      // the oil droplet they surround
      const core = R * 0.5 * (0.7 + intro * 0.3) * (1 + Math.sin(t * 1.7) * 0.02);
      ctx.globalAlpha = intro;
      ctx.shadowColor = mix(gold, cream, 0.1, 0.8);
      ctx.shadowBlur = w * 0.07;
      ctx.drawImage(oil, -core, -core, core * 2, core * 2);
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      molecules.filter((m) => m.z >= 0).forEach(paint);

      orbit(w * 0.43, -0.42, 0.34, true, t * 0.5);
      orbit(w * 0.405, 0.62, 0.22, true, -t * 0.36 + 2);
      ctx.restore();
    };

    const running = () => visible && !hold.current && !still.matches;
    const tick = (now: number) => {
      time += Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      lean.x += (lean.tx - lean.x) * 0.04;
      lean.y += (lean.ty - lean.y) * 0.04;
      draw();
      raf = running() ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (running()) { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
      else draw();
    };
    wake.current = start;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      if (!w) return;
      canvas.width = canvas.height = w * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const point = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      lean.tx = e.clientX / innerWidth - 0.5;
      lean.ty = e.clientY / innerHeight - 0.5;
    };

    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    io.observe(canvas);
    still.addEventListener('change', start);
    addEventListener('pointermove', point, { passive: true });
    size();
    start();

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      io.disconnect();
      still.removeEventListener('change', start);
      removeEventListener('pointermove', point);
    };
  }, []);

  return <canvas ref={ref} className="hm-micelle" role="img" aria-label="Illustration of a micelle: biosurfactant molecules turned around a droplet of oil" />;
}
