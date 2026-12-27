'use client';

import { useEffect, useRef } from 'react';

// Rod-shaped Bacillus cells in a lit field of view, with trails of biosurfactant molecules.
// An illustration, not to scale. Cells are painted once into sprites, then only moved each frame,
// which keeps it light. Everything is repeatable (no Math.random) and drawn in the browser only.

type RGB = [number, number, number];
const hex = (v: string, fallback: string): RGB => {
  const s = /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim() : fallback;
  return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)) as RGB;
};
const mix = (a: RGB, b: RGB, t: number, alpha = 1) => `rgba(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')},${alpha})`;
const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// x, y (fractions of the box, from the centre), depth (-1 far to 1 near), angle, length, kind
type Kind = 'rod' | 'spore' | 'pair';
const CELLS: [number, number, number, number, number, Kind][] = [
  [0.24, -0.31, -0.9, 0.5, 0.2, 'rod'],
  [-0.3, -0.24, -0.6, -0.9, 0.24, 'pair'],
  [0.33, 0.2, -0.45, -1.2, 0.22, 'rod'],
  [-0.27, 0.3, -0.25, 0.25, 0.25, 'spore'],
  [0.15, -0.14, 0.35, -0.55, 0.4, 'spore'],
  [-0.09, 0.1, 0.75, -0.48, 0.52, 'rod'],
  [0.19, 0.31, 0.55, 0.22, 0.3, 'pair'],
];
// trails: which cell it leaves, then two control points and the end (fractions of the box)
const TRAILS: [number, number, number, number, number, number, number][] = [
  [5, -0.3, 0.02, -0.36, -0.2, -0.12, -0.38],
  [4, 0.36, -0.2, 0.44, 0.02, 0.26, 0.12],
  [5, -0.12, 0.3, 0.02, 0.44, 0.36, 0.36],
];

export default function Bacilli({ paused }: { paused: boolean }) {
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
    const wine = hex(css.getPropertyValue('--maroon'), '#641c28');
    const gold = hex(css.getPropertyValue('--gold'), '#c7a34a');
    const ivory = hex(css.getPropertyValue('--cream'), '#faf5e9');
    const black: RGB = [0, 0, 0];
    const leaf: RGB = [74, 118, 80]; // the cells themselves: a soft forest green

    /** One cell body (or two joined ones), painted with shading, grain and highlights. */
    const body = (g: CanvasRenderingContext2D, x: number, len: number, r: number, kind: Kind, seed: number) => {
      const shape = () => {
        g.beginPath();
        g.roundRect(x - len / 2, -r, len, r * 2, r);
      };
      // light from above: bright shoulder, deep belly, a reflected gold edge underneath
      const skin = g.createLinearGradient(0, -r, 0, r);
      [[0, mix(leaf, ivory, 0.45)], [0.18, mix(leaf, ivory, 0.22)], [0.45, mix(leaf, gold, 0.12)], [0.8, mix(leaf, black, 0.42)], [0.93, mix(leaf, black, 0.2)], [1, mix(gold, leaf, 0.2)]]
        .forEach(([at, c]) => skin.addColorStop(at as number, c as string));
      shape();
      g.fillStyle = skin;
      g.fill();
      g.save();
      shape();
      g.clip();
      // rounded ends fall into shade
      const ends = g.createLinearGradient(x - len / 2, 0, x + len / 2, 0);
      [[0, 0.55], [0.14, 0], [0.86, 0], [1, 0.55]].forEach(([at, a]) => ends.addColorStop(at, mix(black, leaf, 0.3, a)));
      g.fillStyle = ends;
      g.fillRect(x - len / 2, -r, len, r * 2);
      // cytoplasm seen through the wall
      for (let i = 0; i < 9; i++) {
        const cx = x + (rand(i, seed) - 0.5) * (len - r), cy = (rand(i, seed + 1) - 0.5) * r, size = r * (0.2 + rand(i, seed + 2) * 0.3);
        const blob = g.createRadialGradient(cx, cy, 0, cx, cy, size);
        blob.addColorStop(0, i % 2 ? mix(gold, ivory, 0.3, 0.34) : mix(leaf, black, 0.5, 0.4));
        blob.addColorStop(1, mix(leaf, black, 0.5, 0));
        g.fillStyle = blob;
        g.fillRect(cx - size, cy - size, size * 2, size * 2);
      }
      // the bumpy surface
      for (let i = 0; i < (len * r) / 26; i++) {
        const px = x + (rand(i, seed + 3) - 0.5) * len, py = (rand(i, seed + 4) - 0.5) * r * 2, s = 0.7 + rand(i, seed + 5) * 1.9;
        g.fillStyle = mix(black, leaf, 0.2, 0.3);
        g.beginPath();
        g.arc(px + s * 0.5, py + s * 0.6, s, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = mix(ivory, gold, 0.3, py < 0 ? 0.42 : 0.16);
        g.beginPath();
        g.arc(px, py, s * 0.75, 0, Math.PI * 2);
        g.fill();
      }
      if (kind === 'spore') {
        const sx = x + len * 0.16;
        const spore = g.createRadialGradient(sx - r * 0.2, -r * 0.2, r * 0.05, sx, 0, r * 0.85);
        spore.addColorStop(0, mix(ivory, ivory, 0));
        spore.addColorStop(0.45, mix(gold, ivory, 0.55, 0.95));
        spore.addColorStop(0.75, mix(gold, leaf, 0.2, 0.85));
        spore.addColorStop(1, mix(gold, leaf, 0.4, 0));
        g.fillStyle = spore;
        g.beginPath();
        g.ellipse(sx, 0, r * 0.95, r * 0.7, 0, 0, Math.PI * 2);
        g.fill();
      }
      // wet-looking reflection
      g.filter = `blur(${r * 0.09}px)`;
      g.fillStyle = mix(ivory, ivory, 0, 0.55);
      g.beginPath();
      g.roundRect(x - len / 2 + r * 0.7, -r * 0.76, len - r * 1.6, r * 0.2, r * 0.1);
      g.fill();
      g.filter = 'none';
      g.restore();
      shape();
      g.strokeStyle = mix(gold, ivory, 0.35, 0.85);
      g.lineWidth = r * 0.07;
      g.stroke();
    };

    const sprite = (length: number, kind: Kind, depth: number, seed: number) => {
      const c = document.createElement('canvas');
      const r = length * (kind === 'pair' ? 0.12 : 0.17), pad = r * 1.2;
      c.width = Math.ceil(length + pad * 2);
      c.height = Math.ceil(r * 2 + pad * 2);
      const g = c.getContext('2d')!;
      g.translate(c.width / 2, c.height / 2);
      // far cells are out of focus, as under a real lens
      const soft = depth < 0 ? -depth * length * 0.022 : 0;
      const one = document.createElement('canvas');
      one.width = c.width;
      one.height = c.height;
      const o = one.getContext('2d')!;
      o.translate(c.width / 2, c.height / 2);
      if (kind === 'pair') {
        const half = length * 0.49;
        body(o, -half / 2 - length * 0.005, half, r, 'rod', seed);
        body(o, half / 2 + length * 0.005, half, r, 'rod', seed + 9);
      } else body(o, 0, length, r, kind, seed);
      g.shadowColor = mix(black, leaf, 0.35, 0.35);
      g.shadowBlur = r * 0.9;
      g.shadowOffsetY = r * 0.45;
      if (soft) g.filter = `blur(${soft}px)`;
      g.drawImage(one, -c.width / 2, -c.height / 2);
      return { image: c, r };
    };

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0, dpr = 1, raf = 0, time = 0, last = 0, visible = true;
    let sprites: ReturnType<typeof sprite>[] = [];
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };

    // where a cell is now: a slow drift on its own small orbit, shifted by the pointer according to depth
    const place = (i: number, t: number) => {
      const [x, y, z, a, len] = CELLS[i];
      const speed = 0.16 + rand(i, 1) * 0.14, phase = rand(i, 2) * 6.28;
      return {
        x: (x + Math.cos(t * speed + phase) * 0.022 + lean.x * z * 0.06) * w,
        y: (y + Math.sin(t * speed * 1.3 + phase) * 0.026 + lean.y * z * 0.06) * w,
        a: a + Math.sin(t * speed * 0.8 + phase) * 0.14,
        z,
        len: len * w,
      };
    };

    const flagella = (i: number, length: number, r: number, t: number, near: number) => {
      ctx.strokeStyle = mix(gold, leaf, 0.45, 0.35 + near * 0.35);
      ctx.lineWidth = w * 0.0022;
      ctx.lineCap = 'round';
      // all over the surface, as in Bacillus: from both sides and both ends
      const roots: [number, number, number][] = [
        [-0.32, -1, -2.1], [0.08, -1, -1.45], [0.34, -1, -0.9], [-0.26, 1, 2.2], [0.14, 1, 1.5], [0.36, 1, 0.95], [-0.5, 0, 3.14], [0.5, 0, 0],
      ];
      roots.forEach(([along, side, heading], k) => {
        const sx = along * length, sy = side * r * 0.9, run = length * (0.34 + rand(i * 8 + k, 3) * 0.24);
        const dx = Math.cos(heading), dy = Math.sin(heading);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        for (let s = 1; s <= 16; s++) {
          const f = s / 16, wave = Math.sin(f * 9 - t * 2.6 + k + i) * r * 0.3 * f;
          ctx.lineTo(sx + dx * run * f - dy * wave, sy + dy * run * f + dx * wave);
        }
        ctx.stroke();
      });
    };

    const cell = (i: number, t: number) => {
      const p = place(i, t), s = sprites[i], near = (p.z + 1) / 2;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.globalAlpha = 0.45 + near * 0.55;
      flagella(i, p.len, s.r / dpr, t, near);
      ctx.drawImage(s.image, -s.image.width / dpr / 2, -s.image.height / dpr / 2, s.image.width / dpr, s.image.height / dpr);
      ctx.restore();
    };

    // golden molecules leaving the cells: a round head and one tail, carried along a soft path
    const trails = (t: number) => {
      TRAILS.forEach(([from, x1, y1, x2, y2, x3, y3], n) => {
        const start = place(from, t);
        const pts = [[start.x, start.y], [x1 * w, y1 * w], [x2 * w, y2 * w], [(x3 + lean.x * 0.03) * w, (y3 + lean.y * 0.03) * w]];
        const at = (f: number, k: 0 | 1) => (1 - f) ** 3 * pts[0][k] + 3 * (1 - f) ** 2 * f * pts[1][k] + 3 * (1 - f) * f * f * pts[2][k] + f ** 3 * pts[3][k];
        const line = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[3][0], pts[3][1]);
        line.addColorStop(0, mix(gold, black, 0.15, 0.7));
        line.addColorStop(1, mix(gold, black, 0.15, 0));
        ctx.strokeStyle = line;
        ctx.lineWidth = w * 0.0024;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
        ctx.stroke();
        for (let k = 0; k < 9; k++) {
          const f = (k / 9 + t * 0.028 + n * 0.04) % 1, fade = Math.sin(f * Math.PI);
          const x = at(f, 0) + Math.sin(k * 7 + t) * w * 0.012, y = at(f, 1) + Math.cos(k * 5 + t * 0.8) * w * 0.012;
          const r = w * (0.006 + rand(k, n) * 0.005), turn = rand(k, n + 4) * 6.28 + Math.sin(t * 0.7 + k) * 0.6;
          ctx.globalAlpha = fade;
          ctx.strokeStyle = mix(gold, black, 0.15);
          ctx.lineWidth = w * 0.0022;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + Math.cos(turn + 0.5) * r * 2, y + Math.sin(turn + 0.5) * r * 2, x + Math.cos(turn) * r * 3.4, y + Math.sin(turn) * r * 3.4);
          ctx.stroke();
          ctx.shadowColor = mix(gold, ivory, 0.2, 0.6);
          ctx.shadowBlur = r * 3;
          ctx.fillStyle = mix(gold, ivory, 0.1);
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
        }
      });
    };

    const draw = () => {
      if (!w) return;
      const t = still.matches ? 12 : time;
      ctx.clearRect(0, 0, w, w);
      ctx.save();
      ctx.translate(w / 2, w / 2);

      // two soft light sources in the liquid
      [[-0.2, -0.28, 0.6, gold, 0.34], [0.26, 0.26, 0.5, ivory, 0.12]].forEach(([x, y, size, colour, a]) => {
        const cx = (x as number) * w, cy = (y as number) * w;
        const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, (size as number) * w);
        light.addColorStop(0, mix(colour as RGB, ivory, 0.2, a as number));
        light.addColorStop(1, mix(colour as RGB, ivory, 0.2, 0));
        ctx.fillStyle = light;
        ctx.fillRect(-w / 2, -w / 2, w, w);
      });
      // specks suspended in it
      for (let i = 0; i < 55; i++) {
        const z = rand(i, 11) * 2 - 1;
        const x = ((rand(i, 12) + t * 0.004 * (1 + z * 0.5)) % 1 - 0.5 + lean.x * z * 0.04) * w;
        const y = (rand(i, 13) - 0.5 + Math.sin(t * 0.2 + i) * 0.015 + lean.y * z * 0.04) * w;
        ctx.fillStyle = mix(gold, leaf, rand(i, 14), 0.16 + rand(i, 15) * 0.3);
        ctx.beginPath();
        ctx.arc(x, y, w * (0.0015 + rand(i, 16) * 0.0035), 0, Math.PI * 2);
        ctx.fill();
      }

      CELLS.forEach((c, i) => c[2] < 0 && cell(i, t));
      trails(t);
      CELLS.forEach((c, i) => c[2] >= 0 && cell(i, t));
      ctx.restore();
    };

    const running = () => visible && !hold.current && !still.matches;
    const tick = (now: number) => {
      time += Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      lean.x += (lean.tx - lean.x) * 0.05;
      lean.y += (lean.ty - lean.y) * 0.05;
      draw();
      raf = running() ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (running()) { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
      else draw();
    };
    wake.current = start;

    const size = () => {
      const width = canvas.clientWidth;
      if (!width || width === w) return;
      w = width;
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = canvas.height = w * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sprites = CELLS.map(([, , z, , len, kind], i) => sprite(len * w * dpr, kind, z, i * 17 + 3));
      draw();
    };
    const point = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || still.matches) return;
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

  return <canvas ref={ref} className="hm-bacilli" role="img" aria-label="Illustration of rod-shaped Bacillus cells releasing biosurfactant molecules" />;
}
