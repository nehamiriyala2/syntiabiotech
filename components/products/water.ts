/**
 * Water for the demonstrations. A drop is a small lens: it shows the photo behind it, magnified,
 * under a shadow, a dark rim, a focused patch of light and a highlight. Positions are given on the
 * photo (fractions of its width and height), so the water sits on the thing in the picture.
 * Everything follows from the progress p, so it runs both ways and nothing moves on its own.
 */
import { seeded } from '@/components/motion/Particles';

type Ctx = CanvasRenderingContext2D;
type Point = [number, number];
/** centre x, centre y, half width, half height */
export type Ell = [number, number, number, number];

export type Water =
  | { kind: 'fruit' | 'skin'; on: Ell[] }
  | { kind: 'fabric'; on: Ell[]; outline: Point[] }
  | { kind: 'leaf'; along: Point[][] }
  | { kind: 'glass' | 'utensil' | 'bowl'; on: Ell }
  | { kind: 'glass'; box: [number, number, number, number] }
  | { kind: 'floor' | 'counter'; box: [number, number, number, number]; nozzle?: Point };

const TAU = Math.PI * 2;
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** where the photo lies inside the canvas (it is shown with object-fit: cover) */
export type View = { w: number; h: number; x: (f: number) => number; y: (f: number) => number; unit: number; img?: HTMLImageElement; ox: number; oy: number; pw: number };

export function view(w: number, h: number, img?: HTMLImageElement): View {
  const k = Math.max(w / 800, h / 840);
  const pw = 800 * k, ph = 840 * k;
  const ox = (w - pw) / 2, oy = (h - ph) / 2;
  return { w, h, pw, ox, oy, img, unit: pw / 66, x: (f) => ox + f * pw, y: (f) => oy + f * ph };
}

/* ---------- the drop itself ---------- */

const sprites: { shade?: HTMLCanvasElement; shadow?: HTMLCanvasElement; small?: HTMLCanvasElement; bubble?: HTMLCanvasElement } = {};

function sprite(draw: (c: Ctx) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  draw(canvas.getContext('2d')!);
  return canvas;
}

const fill = (c: Ctx, g: CanvasGradient) => { c.fillStyle = g; c.fillRect(0, 0, 128, 128); };
const stops = (g: CanvasGradient, list: [number, string][]) => { list.forEach(([at, colour]) => g.addColorStop(at, colour)); return g; };

function shade() {
  return (sprites.shade ??= sprite((c) => {
    // darker under the top edge, lighter towards the bottom where the light gathers
    fill(c, stops(c.createLinearGradient(0, 0, 0, 128), [[0, 'rgba(8,16,24,.34)'], [0.5, 'rgba(8,16,24,0)'], [1, 'rgba(255,255,255,.2)']]));
    fill(c, stops(c.createRadialGradient(64, 60, 38, 64, 64, 66), [[0, 'rgba(6,14,22,0)'], [1, 'rgba(6,14,22,.5)']]));
    fill(c, stops(c.createRadialGradient(72, 102, 0, 72, 102, 36), [[0, 'rgba(255,255,255,.85)'], [1, 'rgba(255,255,255,0)']]));
    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(42, 36, 15, 9, -0.6, 0, TAU);
    c.fill();
    c.globalAlpha = 0.75;
    c.beginPath();
    c.ellipse(63, 25, 4.5, 3, -0.3, 0, TAU);
    c.fill();
  }));
}

function shadow() {
  return (sprites.shadow ??= sprite((c) => {
    fill(c, stops(c.createRadialGradient(64, 64, 20, 64, 64, 63), [[0, 'rgba(20,12,8,.5)'], [1, 'rgba(20,12,8,0)']]));
  }));
}

/** the shading cut to a round, for drops too small to need their own outline or lens */
function small() {
  return (sprites.small ??= sprite((c) => {
    c.beginPath();
    c.arc(64, 64, 62, 0, TAU);
    c.clip();
    c.fillStyle = 'rgba(225,240,245,.16)';
    c.fillRect(0, 0, 128, 128);
    c.drawImage(shade(), 0, 0);
  }));
}

/** an uneven outline; `tail` draws the top out into the neck of a running drop */
function outline(ctx: Ctx, rx: number, ry: number, seed: number, tail: number) {
  ctx.beginPath();
  for (let i = 0; i <= 26; i++) {
    const a = (i / 26) * TAU;
    const wob = 1 + 0.07 * Math.sin(2 * a + seed) + 0.045 * Math.sin(3 * a + seed * 2.3);
    const up = Math.max(-Math.sin(a), 0);
    const px = Math.cos(a) * rx * wob * (1 - tail * 0.3 * up);
    const py = Math.sin(a) * ry * wob * (1 + tail * 1.7 * up ** 6);
    if (i) ctx.lineTo(px, py);
    else ctx.moveTo(px, py);
  }
  ctx.closePath();
}

export type Drop = { x: number; y: number; r: number; seed: number; squash?: number; angle?: number; tail?: number; alpha?: number };

export function drop(ctx: Ctx, v: View, { x, y, r, seed, squash = 0.92, angle = 0, tail = 0, alpha = 1 }: Drop) {
  if (r < 1.1 || alpha < 0.03) return;
  const ry = r * squash;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.drawImage(shadow(), -r * 1.15 + r * 0.2, -ry * 1.1 + ry * 0.36, r * 2.3, ry * 2.3);
  ctx.rotate(angle);
  if (r < 4.5 && !tail) {
    ctx.drawImage(small(), -r, -ry, r * 2, ry * 2);
    ctx.restore();
    return;
  }
  outline(ctx, r, ry, seed, tail);
  ctx.clip();
  const reach = r * (1 + tail * 1.7);
  if (v.img?.naturalWidth) {
    // the lens: a smaller piece of the photo, taken a little above the drop, spread across it
    const scale = v.pw / v.img.naturalWidth;
    const side = (2 * reach) / (1.65 * scale);
    ctx.rotate(-angle);
    ctx.drawImage(v.img, (x - v.ox) / scale - side / 2, (y - v.oy - r * 0.35) / scale - side / 2, side, side, -reach, -reach, reach * 2, reach * 2);
    ctx.rotate(angle);
  }
  ctx.drawImage(shade(), -r * 1.05, -ry * (1.05 + tail * 1.2), r * 2.1, ry * (2.1 + tail * 1.2));
  ctx.restore();
}

/** a drop in the air: drawn out along its path, with a short blur behind it */
function flying(ctx: Ctx, v: View, x: number, y: number, dx: number, dy: number, r: number, seed: number, alpha: number) {
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  const back = r * 5;
  const g = ctx.createLinearGradient(x - ux * back, y - uy * back, x, y);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(1, `rgba(255,255,255,${0.7 * alpha})`);
  ctx.lineCap = 'round';
  ctx.strokeStyle = g;
  ctx.lineWidth = Math.max(r * 0.8, 0.8);
  ctx.beginPath();
  ctx.moveTo(x - ux * back, y - uy * back);
  ctx.lineTo(x, y);
  ctx.stroke();
  drop(ctx, v, { x, y, r, seed, squash: 1.45, angle: Math.atan2(uy, ux) - Math.PI / 2, alpha });
}

/** the ring and the specks thrown up where a drop lands */
function splash(ctx: Ctx, x: number, y: number, r: number, t: number, flat: number) {
  if (t <= 0 || t >= 1) return;
  ctx.save();
  ctx.lineWidth = Math.max(r * 0.22 * (1 - t), 0.7);
  for (const [colour, dy] of [['rgba(30,50,60,', 1.2], ['rgba(255,255,255,', 0]] as const) {
    ctx.strokeStyle = `${colour}${(1 - t) * 0.6})`;
    ctx.beginPath();
    ctx.ellipse(x, y + dy, r * (1 + t * 2.2), r * (1 + t * 2.2) * flat, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.lineCap = 'round';
  ctx.strokeStyle = `rgba(255,255,255,${1 - t})`;
  for (let i = 0; i < 4; i++) {
    const a = -0.5 - i * 0.72;
    const far = r * (1.1 + t * 3);
    const px = x + Math.cos(a) * far, py = y + Math.sin(a) * far * 0.6 + t * t * r * 2;
    ctx.lineWidth = r * 0.3 * (1 - t);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(a) * r * 0.5, py + Math.sin(a) * r * 0.4);
    ctx.stroke();
  }
  ctx.restore();
}

/** the wet path a moving drop leaves: a faint body between a shaded edge and a lit one */
function trail(ctx: Ctx, pts: Point[], width: number, alpha: number) {
  if (pts.length < 2 || alpha <= 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [colour, dx, wide] of [
    [`rgba(255,255,255,${0.13 * alpha})`, 0, 1],
    [`rgba(20,35,45,${0.3 * alpha})`, -0.5, 0.14],
    [`rgba(255,255,255,${0.65 * alpha})`, 0.5, 0.12],
  ] as const) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = Math.max(width * wide, 0.8);
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x + dx * width, y) : ctx.moveTo(x + dx * width, y)));
    ctx.stroke();
  }
  ctx.restore();
}

/** running water from a tap or a jug: a narrowing, wavering column that breaks into drops */
function stream(ctx: Ctx, v: View, from: Point, to: Point, width: number, reach: number, alpha: number, phase: number) {
  if (reach <= 0 || alpha <= 0) return;
  const at = (t: number): Point => [
    lerp(from[0], to[0], t) + Math.sin(t * 11 - phase * 46) * width * 0.16 * t,
    lerp(from[1], to[1], t * t * 0.4 + t * 0.6),
  ];
  const left: Point[] = [], right: Point[] = [];
  for (let i = 0; i <= 20; i++) {
    const t = (i / 20) * reach;
    const [x, y] = at(t);
    const half = width * (0.5 - t * 0.22) * (1 + 0.18 * Math.sin(t * 23 - phase * 70));
    left.push([x - half, y]);
    right.push([x + half, y]);
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  left.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  [...right].reverse().forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.closePath();
  const g = ctx.createLinearGradient(from[0] - width / 2, 0, from[0] + width / 2, 0);
  stops(g, [[0, 'rgba(120,140,150,.3)'], [0.3, 'rgba(255,255,255,.85)'], [0.55, 'rgba(255,255,255,.14)'], [0.8, 'rgba(255,255,255,.7)'], [1, 'rgba(120,140,150,.25)']]);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
  for (let i = 0; i < 6; i++) {
    const t = (phase * 9 + i * 0.29) % 1;
    const [x, y] = at(reach);
    drop(ctx, v, { x: x + Math.sin(i * 2.4) * width * t * 1.6, y: y + t * width * 1.4 - Math.sin(t * Math.PI) * width, r: width * (0.16 + (i % 3) * 0.07), seed: i, alpha: alpha * (1 - t) });
  }
}

/** a soap bubble: nearly clear, a thin coloured skin and one highlight */
export function bubble(ctx: Ctx, x: number, y: number, r: number, alpha: number) {
  if (r < 0.8 || alpha <= 0.02) return;
  sprites.bubble ??= sprite((c) => {
    const [mid, rad] = [64, 62];
    const g = c.createRadialGradient(mid, mid, rad * 0.4, mid, mid, rad);
    stops(g, [[0, 'rgba(255,255,255,.06)'], [0.75, 'rgba(255,255,255,.2)'], [1, 'rgba(255,255,255,.78)']]);
    c.fillStyle = g;
    c.beginPath();
    c.arc(mid, mid, rad, 0, TAU);
    c.fill();
    c.lineWidth = rad * 0.08;
    for (const [colour, a, b] of [['rgba(60,80,90,.35)', 0.1, 2.6], ['rgba(255,190,215,.7)', 2.6, 3.6], ['rgba(240,225,160,.7)', 5.2, 6.1]] as const) {
      c.strokeStyle = colour;
      c.beginPath();
      c.arc(mid, mid, rad * 0.95, a, b);
      c.stroke();
    }
    c.fillStyle = 'rgba(255,255,255,.95)';
    c.beginPath();
    c.ellipse(mid - rad * 0.38, mid - rad * 0.4, rad * 0.24, rad * 0.13, -0.7, 0, TAU);
    c.fill();
  });
  const before = ctx.globalAlpha;
  ctx.globalAlpha = before * alpha;
  ctx.drawImage(sprites.bubble, x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = before;
}

/* ---------- where residue sits, so that water and dirt share a surface ---------- */

function along(line: Point[], t: number): Point {
  const at = clamp(t) * (line.length - 1);
  const i = Math.min(Math.floor(at), line.length - 2);
  return [lerp(line[i][0], line[i + 1][0], at - i), lerp(line[i][1], line[i + 1][1], at - i)];
}

/** the i-th of n places on the surface, in canvas pixels */
export function onSurface(v: View, water: Water, i: number, n: number): Point {
  const u = (i * 0.754877) % 1, w = (i * 0.569841 + 0.13) % 1;
  if ('along' in water) {
    const [x, y] = along(water.along[i % water.along.length], 0.1 + u * 0.8);
    return [v.x(x + (w - 0.5) * 0.05), v.y(y + (((i * 0.31) % 1) - 0.5) * 0.04)];
  }
  if ('box' in water) {
    const [bx, by, bw, bh] = water.box;
    const cols = Math.ceil(Math.sqrt(n * 2));
    return [v.x(bx + (((i % cols) + u) / cols) * bw), v.y(by + ((Math.floor(i / cols) + w) / Math.ceil(n / cols)) * bh)];
  }
  const list = (Array.isArray(water.on[0]) ? water.on : [water.on]) as Ell[];
  const [cx, cy, rx, ry] = list[i % list.length];
  const far = Math.sqrt(u) * 0.78, a = w * TAU;
  return [v.x(cx + Math.cos(a) * far * rx), v.y(cy + Math.sin(a) * far * ry)];
}

/* ---------- each surface has its own behaviour ---------- */

/** a soft-edged, uneven patch */
function patch(ctx: Ctx | Path2D, x: number, y: number, rx: number, ry: number, seed: number) {
  ctx.moveTo(x + rx, y);
  for (let i = 1; i <= 30; i++) {
    const a = (i / 30) * TAU;
    const wob = 1 + 0.16 * Math.sin(3 * a + seed) + 0.09 * Math.sin(7 * a + seed * 3.1);
    ctx.lineTo(x + Math.cos(a) * rx * wob, y + Math.sin(a) * ry * wob);
  }
  ctx.closePath();
}

/** spray from the nozzle: the drops that will land, and a finer mist around them */
function spray(ctx: Ctx, v: View, p: number, nozzle: Point, targets: { x: number; y: number; r: number; at: number; seed: number }[]) {
  targets.forEach((t) => {
    const go = span(p, t.at - 0.11, t.at);
    if (go <= 0 || go >= 1) return;
    const bend = v.h * 0.09;
    const x = lerp(nozzle[0], t.x, go), y = lerp(nozzle[1], t.y, go) - Math.sin(go * Math.PI) * bend;
    const dx = t.x - nozzle[0], dy = t.y - nozzle[1] - Math.cos(go * Math.PI) * Math.PI * bend;
    flying(ctx, v, x, y, dx, dy, Math.max(t.r * 0.55, 1.6), t.seed, Math.min(go * 4, 1));
  });
  const on = span(p, 0.09, 0.14) * (1 - span(p, 0.32, 0.4));
  if (on <= 0 || !targets.length) return;
  const rand = seeded(61);
  ctx.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const t = targets[i % targets.length];
    const q = (rand() + p * 5.5) % 1;
    const jx = (rand() - 0.5) * v.unit * 16, jy = (rand() - 0.5) * v.unit * 14, wide = 0.6 + rand() * 1.1;
    const x = lerp(nozzle[0], t.x + jx, q), y = lerp(nozzle[1], t.y + jy, q);
    ctx.strokeStyle = `rgba(255,255,255,${on * Math.sin(q * Math.PI) * 0.75})`;
    ctx.lineWidth = wide;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - (t.x + jx - nozzle[0]) * 0.035, y - (t.y + jy - nozzle[1]) * 0.035);
    ctx.stroke();
  }
}

/** beads on curved skin of fruit: they gather, merge into larger drops and roll down around it */
function fruit(ctx: Ctx, v: View, on: Ell[], p: number, nozzle: Point) {
  const rand = seeded(83);
  const merge = ease(span(p, 0.42, 0.6));
  const landing: Parameters<typeof spray>[4] = [];
  on.forEach(([cx, cy, rx, ry], f) => {
    // a point on the fruit, -1..1 each way; drops near the edge are seen side-on, so they narrow
    const place = (a: number, b: number): Point => [v.x(cx + a * rx), v.y(cy + b * ry)];
    const gather: Point[] = [[-0.34, -0.28], [0.3, -0.05], [-0.02, 0.26]];
    const beads = Array.from({ length: 17 }, (_, i) => {
      const far = Math.sqrt(rand()) * 0.86, a = rand() * TAU;
      return { a: Math.cos(a) * far, b: Math.sin(a) * far, far, r: v.unit * (0.35 + rand() ** 2 * 1.15), at: 0.22 + rand() * 0.18, seed: rand() * TAU, to: gather[i % 3] };
    });
    beads.forEach((d, i) => {
      const joins = i % 4 !== 3;
      const a = joins ? lerp(d.a, d.to[0], merge) : d.a;
      const b = joins ? lerp(d.b, d.to[1], merge) : d.b;
      const [x, y] = place(a, b);
      const formed = ease(span(p, d.at, d.at + 0.05));
      const r = d.r * formed;
      const gone = joins ? ease(span(merge, 0.7, 1)) : ease(span(p, 0.9, 1)) * (i % 8 === 3 ? 0 : 1);
      drop(ctx, v, { x, y, r: r * (1 - gone * 0.4), seed: d.seed, squash: lerp(1, 0.68, d.far), angle: Math.atan2(b, a) + Math.PI / 2, alpha: 1 - gone });
      splash(ctx, x, y, d.r, span(p, d.at, d.at + 0.04), 0.75);
      if (i % 2 === 0) landing.push({ x: place(d.a, d.b)[0], y: place(d.a, d.b)[1], r: d.r, at: d.at, seed: d.seed });
    });
    gather.forEach(([a0, b0], i) => {
      const grown = ease(span(merge, 0.35, 1));
      if (!grown) return;
      const run = span(p, 0.6 + ((f * 3 + i) % 7) * 0.025, 0.82 + ((f + i) % 4) * 0.025);
      // gravity: slow to start; across a round surface the path draws in towards the underside
      const b = lerp(b0, 1.02, run * run);
      const a = a0 * Math.sqrt(Math.max(1 - b * b, 0.04) / (1 - b0 * b0));
      const fall = span(run, 0.86, 1);
      const [x, y] = place(a, b);
      const path = Array.from({ length: 12 }, (_, k) => {
        const bb = lerp(b0, b, k / 11);
        return place(a0 * Math.sqrt(Math.max(1 - bb * bb, 0.04) / (1 - b0 * b0)), bb);
      });
      const r = v.unit * (1.5 + (i % 2) * 0.35) * grown;
      trail(ctx, path, r * 0.95, Math.min(run * 3, 1) * (1 - span(p, 0.9, 1)));
      drop(ctx, v, { x, y: y + fall * fall * v.unit * 14, r, seed: f + i * 2, tail: Math.min(run * 1.6, 0.8) * (1 - fall * 0.7), squash: 1, alpha: 1 - fall });
    });
  });
  spray(ctx, v, p, nozzle, landing);
}

/** on leaves the drops find the midrib, join up and run along it to the tip */
function leaf(ctx: Ctx, v: View, lines: Point[][], p: number, nozzle: Point) {
  const rand = seeded(97);
  const settle = ease(span(p, 0.42, 0.6));
  const landing: Parameters<typeof spray>[4] = [];
  lines.forEach((line, l) => {
    const px = line.map(([x, y]) => [v.x(x), v.y(y)] as Point);
    const run = ease(span(p, 0.6 + (l % 4) * 0.02, 0.86));
    if (run > 0) trail(ctx, Array.from({ length: 16 }, (_, k) => along(px, (k / 15) * Math.min(0.3 + run, 1))), v.unit * 1.6, (1 - span(p, 0.9, 1) * 0.8) * Math.min(run * 3, 1) * 0.6);
    for (let i = 0; i < 13; i++) {
      const t = 0.06 + rand() * 0.84;
      const off = (rand() - 0.5) * v.unit * 7, lift = (rand() - 0.5) * v.unit * 5;
      const d = { r: v.unit * (0.55 + rand() ** 2 * 1.2), at: 0.22 + rand() * 0.18, seed: rand() * TAU };
      const [sx, sy] = along(px, t);
      const keeps = i % 5 === 4;
      const [mx, my] = keeps ? [sx + off, sy + lift] : [lerp(sx + off, sx, settle), lerp(sy + lift, sy, settle)];
      const formed = ease(span(p, d.at, d.at + 0.05));
      const taken = keeps ? ease(span(p, 0.92, 1)) * (i % 2) : ease(span(run, t * 0.4, t * 0.4 + 0.25));
      drop(ctx, v, { x: mx, y: my, r: d.r * formed, seed: d.seed, squash: 0.8, alpha: 1 - taken });
      splash(ctx, sx + off, sy + lift, d.r, span(p, d.at, d.at + 0.04), 0.6);
      if (i % 2 === 0) landing.push({ x: sx + off, y: sy + lift, r: d.r, at: d.at, seed: d.seed });
    }
    // the joined drop: grows as it collects, stretches along the leaf, falls from the tip
    const grown = ease(span(settle, 0.4, 1));
    if (grown) {
      const t = lerp(0.18, 1, run * run);
      const [x, y] = along(px, t);
      const [bx, by] = along(px, t - 0.06);
      const fall = span(run, 0.88, 1);
      drop(ctx, v, { x, y: y + fall * fall * v.unit * 12, r: v.unit * (1.6 + run * 0.9) * grown, seed: l, squash: 1, tail: run * 0.7, angle: (Math.atan2(y - by, x - bx) - Math.PI / 2) * (1 - fall), alpha: 1 - fall });
    }
  });
  spray(ctx, v, p, nozzle, landing);
}

/** fabric takes the water in: patches that darken and creep along the fibres; no beads stay on top */
function fabric(ctx: Ctx, v: View, on: Ell[], edge: Point[], p: number, nozzle: Point) {
  const rand = seeded(113);
  const soak = ease(span(p, 0.42, 0.66));
  const dry = ease(span(p, 0.88, 1));
  const landing: Parameters<typeof spray>[4] = [];
  const wet: { x: number; y: number; rx: number; ry: number; seed: number }[] = [];
  const cloth = new Path2D();
  edge.forEach(([x, y], i) => (i ? cloth.lineTo(v.x(x), v.y(y)) : cloth.moveTo(v.x(x), v.y(y))));
  cloth.closePath();
  on.forEach(([cx, cy, rx, ry]) => {
    for (let i = 0; i < 9; i++) {
      const u = ((i + 0.3 + rand() * 0.4) / 9) * 2 - 1, q = (rand() - 0.5) * 1.1;
      const x = v.x(cx + u * rx), y = v.y(cy + q * ry);
      const d = { x, y, r: v.unit * (0.8 + rand() * 0.9), at: 0.22 + rand() * 0.2, seed: rand() * TAU };
      landing.push(d);
      const spreading = ease(span(p, d.at, d.at + 0.3));
      const size = d.r * (0.9 + spreading * 1.9 + soak * 1.4) * (p >= d.at ? 1 : 0);
      if (size) wet.push({ x, y, rx: size * 1.05, ry: size * 0.68, seed: d.seed });
    }
  });
  if (wet.length) {
    ctx.save();
    ctx.clip(cloth);
    // a paler damp front around wetter middles, joining up until the whole cloth is soaked
    for (const [grow, strength] of [[1.5, 0.08], [1.15, 0.1], [0.8, 0.14]] as const) {
      const path = new Path2D();
      wet.forEach((s) => patch(path, s.x, s.y, s.rx * grow, s.ry * grow, s.seed + grow * 7));
      ctx.fillStyle = `rgba(30,14,10,${strength * (1 - dry * 0.85)})`;
      ctx.fill(path);
    }
    ctx.fillStyle = `rgba(30,14,10,${0.34 * soak * (1 - dry)})`;
    ctx.fill(cloth);
    // water creeping out along the threads, and a low sheen on the soaked cloth
    ctx.lineCap = 'round';
    wet.forEach((s, i) => {
      ctx.lineWidth = 1;
      for (let k = 0; k < 14; k++) {
        const side = k % 2 ? 1 : -1;
        const yy = s.y + ((k / 14) - 0.5) * s.ry * 1.7;
        const from = s.x + side * s.rx * 0.82;
        ctx.strokeStyle = `rgba(36,18,12,${0.28 * (1 - dry)})`;
        ctx.beginPath();
        ctx.moveTo(from, yy);
        ctx.lineTo(from + side * s.rx * (0.16 + ((i * 7 + k) % 5) * 0.09), yy + ((k % 3) - 1) * 1.5);
        ctx.stroke();
      }
    });
    for (let i = 0; i < wet.length * 4; i++) {
      const s = wet[i % wet.length];
      const gx = s.x + Math.sin(i * 12.9) * s.rx * 0.8, gy = s.y + Math.cos(i * 7.3) * s.ry * 0.7;
      ctx.strokeStyle = `rgba(255,255,255,${0.5 * soak * (1 - dry)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + v.unit * (0.6 + (i % 3) * 0.35), gy - 1);
      ctx.stroke();
    }
    ctx.restore();
  }
  // each drop sits for a moment, flattens and sinks in
  landing.forEach((d) => {
    const sink = span(p, d.at, d.at + 0.09);
    if (p >= d.at) drop(ctx, v, { x: d.x, y: d.y, r: d.r * (1 + sink * 0.8), seed: d.seed, squash: lerp(0.8, 0.25, sink), alpha: 1 - ease(sink) });
  });
  spray(ctx, v, p, nozzle, landing);
  // rinse water running through and dripping off the bottom edge
  const rinse = span(p, 0.62, 0.7) * (1 - span(p, 0.82, 0.9));
  if (rinse > 0) {
    const [cx, cy, rx, ry] = on[on.length - 1];
    for (let i = 0; i < 9; i++) {
      const t = (p * 8 + i * 0.211) % 1;
      drop(ctx, v, { x: v.x(cx + (i / 8 - 0.5) * rx * 1.6), y: v.y(cy + ry) + t * t * v.unit * 9, r: v.unit * (0.55 + (i % 3) * 0.25), seed: i, tail: t * 0.6, squash: 1, alpha: rinse * (1 - t) });
    }
  }
}

const boxOf = (water: { on: Ell } | { box: [number, number, number, number] }) =>
  'box' in water ? water.box : ([water.on[0] - water.on[2], water.on[1] - water.on[3], water.on[2] * 2, water.on[3] * 2] as const);

/** upright glass, mirror or tile: drops stick, join, slide and leave trails until they are wiped */
function glass(ctx: Ctx, v: View, water: { on: Ell } | { box: [number, number, number, number] }, p: number, front: number) {
  const rand = seeded(131);
  const [bx, by, bw, bh] = boxOf(water);
  const oval = 'on' in water;
  const x0 = v.x(bx), y0 = v.y(by), w = v.x(bx + bw) - x0, h = v.y(by + bh) - y0;
  const nozzle: Point = [x0 + w * 1.02, y0 - h * 0.02];
  const merge = ease(span(p, 0.42, 0.6));
  const landing: Parameters<typeof spray>[4] = [];
  const size = v.unit * (oval ? 0.8 : 1);
  ctx.save();
  if (oval) {
    ctx.beginPath();
    ctx.ellipse(x0 + w / 2, y0 + h / 2, w / 2, h / 2, 0, 0, TAU);
    ctx.clip();
  }
  // wiped clean behind the cloth or blade
  ctx.beginPath();
  ctx.rect(front, 0, v.w - front, v.h);
  ctx.clip();
  const runners = oval ? 5 : 8;
  const heads = Array.from({ length: runners }, (_, i) => ({ x: x0 + ((i + 0.5 + (rand() - 0.5) * 0.6) / runners) * w, y: y0 + h * (0.12 + rand() * 0.42), lag: rand() * 0.14, seed: rand() * TAU }));
  heads.forEach((d) => {
    const grown = ease(span(merge, 0.2, 1));
    if (!grown) return;
    const run = span(p, 0.52 + d.lag, 0.84 + d.lag);
    const at = (t: number): Point => [d.x + Math.sin(t * 9 + d.seed) * size * 1.1 * Math.min(t * 3, 1), d.y + t * t * h * 0.6];
    const path = Array.from({ length: 18 }, (_, k) => at((k / 17) * run));
    if (run > 0) trail(ctx, path, size * 1.5, 1);
    for (let k = 1; k < 6; k++) {
      if (run < k / 6) break;
      const [x, y] = at(k / 6);
      drop(ctx, v, { x: x + Math.sin(k * 5 + d.seed) * size * 0.5, y, r: size * (0.3 + (k % 3) * 0.14), seed: k });
    }
    const [x, y] = at(run);
    drop(ctx, v, { x, y, r: size * (1.45 + run * 0.5) * grown, seed: d.seed, squash: 1.08, tail: Math.min(run * 1.4, 0.7) });
  });
  for (let i = 0; i < (oval ? 60 : 105); i++) {
    const x = x0 + rand() * w, y = y0 + rand() * h;
    const d = { x, y, r: size * (0.22 + rand() ** 3 * 1.35), at: 0.22 + rand() * 0.2, seed: rand() * TAU };
    const near = heads[i % runners];
    const joins = Math.abs(x - near.x) < w * 0.12 && Math.abs(y - near.y) < h * 0.2;
    drop(ctx, v, {
      x: joins ? lerp(x, near.x, merge) : x,
      y: joins ? lerp(y, near.y, merge) : y,
      r: d.r * ease(span(p, d.at, d.at + 0.04)),
      seed: d.seed,
      squash: d.r > size ? 1.06 : 0.96,
      alpha: joins ? 1 - ease(span(merge, 0.75, 1)) : 1,
    });
    splash(ctx, x, y, d.r * 0.8, span(p, d.at, d.at + 0.035), 0.9);
    if (i % 3 === 0) landing.push(d);
  }
  ctx.restore();
  spray(ctx, v, p, nozzle, landing);
}

/** a flat surface: liquid lands, spreads into one wet sheet that mirrors the room, then is taken up */
function flat(ctx: Ctx, v: View, water: Extract<Water, { kind: 'floor' | 'counter' }>, p: number, front: number) {
  const rand = seeded(151);
  const [bx, by, bw, bh] = water.box;
  const x0 = v.x(bx), y0 = v.y(by), w = v.x(bx + bw) - x0, h = v.y(by + bh) - y0;
  const spread = ease(span(p, 0.3, 0.6));
  // the thinner the strip of floor in the photo, the further off it is, and the smaller its drops
  const u = v.unit * Math.min(Math.max(bh * 2.3, 0.45), 0.8);
  const pools = Array.from({ length: 11 }, (_, i) => ({
    x: x0 + ((i % 4) + 0.2 + rand() * 0.6) * (w / 4),
    y: y0 + (Math.floor(i / 4) + 0.3 + rand() * 0.5) * (h / 3),
    r: u * (1.3 + rand() * 1.4),
    at: 0.21 + rand() * 0.17,
    seed: rand() * TAU,
  }));
  ctx.save();
  ctx.beginPath();
  ctx.rect(front, 0, v.w - front, v.h);
  ctx.clip();
  const sheet = new Path2D();
  pools.forEach((s) => {
    if (p < s.at || p < 0.36) return;
    const size = s.r * (0.3 + ease(span(p, 0.36, 0.46)) * 0.9 + spread * 2.8);
    patch(sheet, s.x, s.y, size * 1.5, size * 0.46, s.seed);
  });
  // the rim first; the inside is then repainted, so only the outer edge of the joined pools stays
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(255,255,255,.45)';
  ctx.lineWidth = 3.5;
  ctx.stroke(sheet);
  ctx.strokeStyle = 'rgba(25,40,50,.22)';
  ctx.lineWidth = 1.5;
  ctx.stroke(sheet);
  ctx.save();
  ctx.clip(sheet);
  if (v.img?.naturalWidth) {
    const ph = v.y(1) - v.y(0);
    ctx.drawImage(v.img, v.ox, v.oy, v.pw, ph);
    // the reflection of what stands behind, mirrored at the far edge of the surface
    ctx.translate(0, y0 * 2);
    ctx.scale(1, -1);
    ctx.globalAlpha = 0.13;
    ctx.drawImage(v.img, v.ox, v.oy, v.pw, ph);
  }
  ctx.restore();
  ctx.save();
  ctx.clip(sheet);
  ctx.fillStyle = water.kind === 'counter' ? 'rgba(255,236,196,.1)' : 'rgba(205,232,238,.12)';
  ctx.fillRect(x0, y0 - h, w, h * 3);
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const gx = x0 + ((i * 0.618) % 1) * w, gy = y0 + ((i * 0.755) % 1) * h;
    const long = u * (1.5 + (i % 5));
    ctx.strokeStyle = `rgba(255,255,255,${0.1 + 0.22 * Math.abs(Math.sin(i + p * 14))})`;
    ctx.lineWidth = 1 + (i % 2);
    ctx.beginPath();
    ctx.moveTo(gx - long, gy);
    ctx.quadraticCurveTo(gx, gy - 2, gx + long, gy);
    ctx.stroke();
  }
  ctx.restore();
  // separate beads around the edge of the sheet, and each drop as it arrives
  for (let i = 0; i < 26; i++) {
    const x = x0 + ((i * 0.618 + 0.11) % 1) * w, y = y0 + ((i * 0.755 + 0.4) % 1) * h;
    drop(ctx, v, { x, y, r: u * (0.35 + (i % 4) * 0.24) * ease(span(p, 0.26 + (i % 7) * 0.02, 0.34 + (i % 7) * 0.02)), seed: i, squash: 0.55 });
  }
  pools.forEach((s) => {
    const merged = span(p, 0.4, 0.5);
    if (p >= s.at) drop(ctx, v, { x: s.x, y: s.y, r: s.r * (1.2 + merged), seed: s.seed, squash: lerp(0.62, 0.3, merged), alpha: 1 - merged });
    splash(ctx, s.x, s.y, s.r, span(p, s.at, s.at + 0.05), 0.35);
  });
  ctx.restore();
  const nozzle: Point = water.nozzle ? [v.x(water.nozzle[0]), v.y(water.nozzle[1])] : [v.w * 0.9, Math.max(y0 - v.h * 0.5, 8)];
  spray(ctx, v, p, nozzle, pools.flatMap((s) => [s, { ...s, x: s.x + u * 4, at: s.at - 0.015, r: s.r * 0.6 }]));
}

/** a pan under the tap: drops and suds, then running water that sheets off its lower edge */
function utensil(ctx: Ctx, v: View, on: Ell, p: number) {
  const rand = seeded(173);
  const [cx, cy, rx, ry] = on;
  const nozzle: Point = [v.x(cx + rx * 1.1), v.y(cy - ry * 1.5)];
  const rinse = ease(span(p, 0.62, 0.7)) * (1 - ease(span(p, 0.84, 0.9)));
  const landing: Parameters<typeof spray>[4] = [];
  for (let i = 0; i < 46; i++) {
    const far = Math.sqrt(rand()) * 0.9, a = rand() * TAU;
    const x = v.x(cx + Math.cos(a) * far * rx), y = v.y(cy + Math.sin(a) * far * ry);
    const d = { x, y, r: v.unit * (0.3 + rand() ** 2 * 1.2), at: 0.22 + rand() * 0.19, seed: rand() * TAU };
    const run = span(p, 0.64 + rand() * 0.12, 0.92);
    const down = i % 4 === 0 ? 0 : run * run;
    const end = v.y(cy + ry * 0.92);
    drop(ctx, v, { x, y: lerp(y, Math.max(end, y), down), r: d.r * ease(span(p, d.at, d.at + 0.04)), seed: d.seed, tail: Math.min(down * 2, 0.7), squash: 0.9, alpha: 1 - ease(span(down, 0.75, 1)) });
    splash(ctx, x, y, d.r, span(p, d.at, d.at + 0.035), 0.8);
    if (i % 2 === 0) landing.push(d);
  }
  spray(ctx, v, p, nozzle, landing);
  if (rinse > 0) {
    const hit: Point = [v.x(cx + rx * 0.18), v.y(cy - ry * 0.05)];
    stream(ctx, v, [v.x(cx + rx * 0.55), v.y(0.02)], hit, v.unit * 3.6, Math.min(rinse * 2, 1), rinse, p);
    // fanning out over the pan and falling from its lower edge
    for (let i = -2; i <= 2; i++) {
      const out: Point = [v.x(cx + i * rx * 0.3), v.y(cy + ry * 0.9)];
      trail(ctx, Array.from({ length: 10 }, (_, k) => [lerp(hit[0], out[0], k / 9), lerp(hit[1], out[1], (k / 9) ** 1.5)] as Point), v.unit * 1.8, rinse * 0.55);
    }
    stream(ctx, v, [v.x(cx - rx * 0.38), v.y(cy + ry * 0.86)], [v.x(cx - rx * 0.46), v.y(cy + ry * 1.65)], v.unit * 3, rinse, rinse * 0.95, p + 0.4);
  }
}

/** the bowl: liquid from under the rim runs down the curve into the water, then a flush circles it */
function bowl(ctx: Ctx, v: View, on: Ell, p: number) {
  const [cx, cy, rx, ry] = on;
  const flush = span(p, 0.66, 0.9);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (1.1 + i * 0.16);
    const from: Point = [v.x(cx + Math.cos(a) * rx), v.y(cy + Math.sin(a) * ry)];
    const to: Point = [v.x(cx + Math.cos(a) * rx * 0.22), v.y(cy + ry * 0.55)];
    const run = ease(span(p, 0.14 + (i % 4) * 0.035, 0.44 + (i % 4) * 0.035));
    if (!run) continue;
    const at = (t: number): Point => [lerp(from[0], to[0], t * t) + Math.sin(t * 8 + i) * v.unit * 0.5, lerp(from[1], to[1], t)];
    trail(ctx, Array.from({ length: 14 }, (_, k) => at((k / 13) * run)), v.unit * 1.1, (1 - flush) * 0.4);
    const [x, y] = at(run);
    drop(ctx, v, { x, y, r: v.unit * (1.1 + (i % 3) * 0.25), seed: i, tail: (1 - span(run, 0.8, 1)) * 0.7, squash: 1, alpha: 1 - span(run, 0.92, 1) });
  }
  const pool = ease(span(p, 0.3, 0.6)) * (1 - span(p, 0.88, 0.98));
  if (pool > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(v.x(cx), v.y(cy + ry * 0.55), v.unit * rx * 72 * pool + 1, v.unit * ry * 40 * pool + 1, 0, 0, TAU);
    const g = ctx.createLinearGradient(0, v.y(cy + ry * 0.2), 0, v.y(cy + ry));
    stops(g, [[0, 'rgba(80,150,160,.34)'], [1, 'rgba(225,245,248,.5)']]);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
  if (flush > 0 && flush < 1) {
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) {
      const inward = (flush * 1.6 + i * 0.0625) % 1;
      const r = 1 - inward * 0.75, a = i * 2.4 + flush * 16;
      const y = v.y(cy + inward * ry * 0.4);
      for (const [colour, dy] of [['rgba(50,110,125,', 2], ['rgba(255,255,255,', 0]] as const) {
        ctx.strokeStyle = `${colour}${Math.sin(flush * Math.PI) * 0.75})`;
        ctx.lineWidth = v.unit * (0.35 + (i % 3) * 0.3);
        ctx.beginPath();
        ctx.ellipse(v.x(cx), y + dy, Math.abs(v.x(cx + rx * r) - v.x(cx)), Math.abs(v.y(cy + ry * r) - v.y(cy)), 0, a, a + 0.9);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

/** on skin, only while rinsing: water from above, beads that run down, a few left at the end */
function skin(ctx: Ctx, v: View, on: Ell[], p: number) {
  const rand = seeded(191);
  const rinse = ease(span(p, 0.6, 0.68)) * (1 - ease(span(p, 0.84, 0.9)));
  on.forEach(([cx, cy, rx, ry], s) => {
    for (let i = 0; i < 24; i++) {
      const far = Math.sqrt(rand()) * 0.85, a = rand() * TAU;
      const x = v.x(cx + Math.cos(a) * far * rx), y = v.y(cy + Math.sin(a) * far * ry);
      const at = 0.62 + rand() * 0.16;
      const moves = i % 3 === 0;
      const run = moves ? span(p, at + 0.03, 0.96) : 0;
      const down = run * run * v.unit * 13;
      if (moves && run) trail(ctx, [[x, y], [x, y + down]], v.unit * 1.1, 0.8 * (1 - run));
      drop(ctx, v, { x, y: y + down, r: v.unit * (0.3 + rand() ** 2 * 0.95) * ease(span(p, at, at + 0.04)), seed: a, tail: Math.min(run * 2, 0.65), alpha: moves ? 1 - ease(span(run, 0.7, 1)) : 1 });
    }
    if (rinse > 0 && s === 0) stream(ctx, v, [v.x(cx + rx * 0.5), v.y(0)], [v.x(cx + rx * 0.2), v.y(cy - ry * 0.45)], v.unit * 4, Math.min(rinse * 2, 1), rinse * 0.9, p);
  });
}

/** `front` is the line a cloth, mop or blade has reached; water behind it has been taken up */
export function drawWater(ctx: Ctx, v: View, water: Water, p: number, front: number) {
  const corner: Point = [v.w * 0.93, v.h * 0.05];
  if (water.kind === 'fruit') fruit(ctx, v, water.on, p, corner);
  else if (water.kind === 'leaf') leaf(ctx, v, water.along, p, corner);
  else if (water.kind === 'fabric') fabric(ctx, v, water.on, water.outline, p, corner);
  else if (water.kind === 'glass') glass(ctx, v, water, p, front);
  else if (water.kind === 'floor' || water.kind === 'counter') flat(ctx, v, water, p, front);
  else if (water.kind === 'utensil') utensil(ctx, v, water.on, p);
  else if (water.kind === 'bowl') bowl(ctx, v, water.on, p);
  else if (water.kind === 'skin') skin(ctx, v, water.on, p);
}
