/**
 * Draws one moment of a demonstration. Everything follows from the progress p (0 to 1), so the
 * same drawing runs forwards and backwards with the scroll and nothing animates on its own.
 */
import { seeded } from '@/components/motion/Particles';
import type { Demo } from './demos';
import { bubble, drawWater, drop, onSurface, view, type View } from './water';

type Ctx = CanvasRenderingContext2D;
export type Blob = { x: number; y: number; r: number; turn: number; shape: number[]; late: number };

export const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
/** how far p has got through the span a..b */
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const TAU = Math.PI * 2;

export function scatter(seed: number, n: number): Blob[] {
  const rand = seeded(seed);
  // a loose grid, so the residue covers the area without heaping up in one corner
  const cols = Math.ceil(Math.sqrt(n * 1.6));
  const rows = Math.ceil(n / cols);
  return Array.from({ length: n }, (_, i) => ({
    x: ((i % cols) + 0.15 + rand() * 0.7) / cols,
    y: (Math.floor(i / cols) + 0.15 + rand() * 0.7) / rows,
    r: 0.55 + rand() * 0.75,
    turn: rand() * TAU,
    shape: Array.from({ length: 9 }, () => 0.65 + rand() * 0.55),
    late: rand(),
  }));
}

const SOIL: Record<Demo['soil'], [string, string]> = {
  grease: ['rgba(186,128,30,.82)', 'rgba(110,66,14,.55)'],
  dirt: ['rgba(92,62,34,.9)', 'rgba(70,46,24,.5)'],
  stain: ['rgba(122,40,28,.85)', 'rgba(150,70,30,.45)'],
  smudge: ['rgba(235,240,240,.5)', 'rgba(210,220,224,.2)'],
  deposit: ['rgba(206,190,150,.85)', 'rgba(150,130,90,.45)'],
  skin: ['rgba(120,82,54,.75)', 'rgba(150,104,72,.35)'],
  dry: ['rgba(140,98,70,.7)', 'rgba(255,250,240,.55)'],
};

function blobPath(ctx: Ctx, b: Blob, r: number) {
  const pts = b.shape.map((s, i) => {
    const a = b.turn + (i / b.shape.length) * TAU;
    return [Math.cos(a) * r * s, Math.sin(a) * r * s * 0.78];
  });
  ctx.beginPath();
  pts.forEach(([x, y], i) => {
    const [nx, ny] = pts[(i + 1) % pts.length];
    if (!i) ctx.moveTo((x + nx) / 2, (y + ny) / 2);
    else ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
  });
  ctx.quadraticCurveTo(pts[0][0], pts[0][1], (pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2);
}

function residue(ctx: Ctx, soil: Demo['soil'], b: Blob, r: number) {
  const [core, edge] = SOIL[soil];
  if (soil === 'smudge') {
    // a fingerprint: ridges around a centre
    ctx.strokeStyle = core;
    ctx.lineWidth = Math.max(r * 0.07, 1);
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      ctx.ellipse((i % 2) * r * 0.06, 0, r * 0.18 * i, r * 0.24 * i, b.turn, b.shape[i] * 2, b.shape[i] * 2 + 4.6);
      ctx.stroke();
    }
    return;
  }
  if (soil === 'skin') {
    // fine specks and a little shine of oil
    for (let i = 0; i < 9; i++) {
      const a = b.turn + i * 2.39996;
      const far = r * 1.3 * Math.sqrt((i + 0.5) / 9);
      ctx.fillStyle = i % 3 ? core : 'rgba(255,246,225,.75)';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * far, Math.sin(a) * far, r * (i % 3 ? 0.09 : 0.16) * b.shape[i], 0, TAU);
      ctx.fill();
    }
    return;
  }
  if (soil === 'dry') {
    // short crossing creases, like the surface of dry skin
    ctx.lineWidth = Math.max(r * 0.05, 0.7);
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const a = b.turn + (i % 3) * 1.05 + b.shape[i] * 0.3;
      const [ox, oy] = [Math.cos(i * 2.4) * r * 1.1 * b.shape[i], Math.sin(i * 2.4) * r * 0.9];
      const [dx, dy] = [Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55];
      ctx.strokeStyle = i % 3 ? core : edge;
      ctx.beginPath();
      ctx.moveTo(ox - dx, oy - dy);
      ctx.quadraticCurveTo(ox + dy * 0.3, oy - dx * 0.3, ox + dx, oy + dy);
      ctx.stroke();
    }
    return;
  }
  if (soil === 'dirt') {
    // grit: a faint uneven smear with grains scattered unevenly through it
    ctx.rotate(Math.sin(b.turn) * 0.5);
    ctx.fillStyle = 'rgba(96,68,38,.3)';
    blobPath(ctx, b, r);
    ctx.fill();
    ctx.translate(r * 0.6, r * 0.2);
    blobPath(ctx, b, r * 0.6);
    ctx.fill();
    ctx.translate(-r * 0.6, -r * 0.2);
    const rand = seeded(1 + Math.floor(b.turn * 997));
    for (let i = 0; i < 22; i++) {
      const x = (rand() - 0.5) * r * 2.6, y = (rand() - 0.5) * r * 1.4;
      ctx.fillStyle = i % 4 ? core : 'rgba(150,112,66,.85)';
      ctx.beginPath();
      ctx.ellipse(x, y, r * (0.03 + rand() ** 2 * 0.17), r * (0.02 + rand() * 0.08), rand() * TAU, 0, TAU);
      ctx.fill();
    }
    return;
  }
  const g = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r * 1.15);
  g.addColorStop(0, core);
  g.addColorStop(1, edge);
  ctx.fillStyle = g;
  blobPath(ctx, b, r);
  ctx.fill();
  // specks around the main mark
  ctx.fillStyle = edge;
  b.shape.slice(0, 5).forEach((s, i) => {
    const a = b.turn + i * 1.7;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * (1.1 + s * 0.5), Math.sin(a) * r * (0.8 + s * 0.4), r * 0.1 * s, 0, TAU);
    ctx.fill();
  });
  if (soil === 'grease') {
    ctx.fillStyle = 'rgba(255,240,200,.45)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.3, -r * 0.25, r * 0.22, r * 0.1, -0.5, 0, TAU);
    ctx.fill();
  }
}

/** a point of light, for scent: not water */
function glint(ctx: Ctx, x: number, y: number, r: number, alpha: number) {
  if (r < 0.5 || alpha <= 0) return;
  ctx.fillStyle = `rgba(255,236,186,${alpha})`;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU, far = i % 2 ? r * 0.3 : r * 1.5;
    ctx.lineTo(x + Math.cos(a) * far, y + Math.sin(a) * far);
  }
  ctx.fill();
}

function surfactant(ctx: Ctx, x: number, y: number, angle: number, size: number, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#fbe7ae';
  ctx.lineWidth = size * 0.28;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(size * 0.9, size * 0.5, size * 1.8, 0);
  ctx.stroke();
  ctx.fillStyle = '#c7a34a';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.55, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function enzyme(ctx: Ctx, x: number, y: number, angle: number, size: number, bite: number, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#8d2437';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, size, bite, TAU - bite);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function tool(ctx: Ctx, kind: Demo['tool'], x: number, top: number, bottom: number, w: number, alpha: number) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const h = bottom - top;
  const unit = w / 100;
  const mid = top + h / 2;
  if (kind === 'rinse' || kind === 'swirl' || kind === 'spread') {
    // water, the drum and the cream are drawn with the surface they belong to
  } else if (kind === 'squeegee') {
    ctx.fillStyle = '#1f2b2d';
    ctx.fillRect(x - unit * 1.2, top, unit * 2.4, h);
    ctx.fillStyle = '#c9d3d6';
    ctx.fillRect(x - unit * 0.4, top, unit * 0.8, h);
    ctx.fillStyle = '#641c28';
    ctx.beginPath();
    ctx.roundRect(x + unit, mid - unit * 3, unit * 12, unit * 6, unit * 3);
    ctx.fill();
  } else if (kind === 'wipe') {
    ctx.fillStyle = '#ead9b4';
    ctx.strokeStyle = '#b89a52';
    ctx.lineWidth = unit * 0.5;
    ctx.beginPath();
    ctx.roundRect(x - unit * 7, mid - unit * 10 + Math.sin(x / (unit * 7)) * h * 0.22, unit * 14, unit * 20, unit * 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    for (let i = -1; i <= 1; i++) {
      const yy = mid + Math.sin(x / (unit * 7)) * h * 0.22 + i * unit * 5;
      ctx.moveTo(x - unit * 5, yy);
      ctx.lineTo(x + unit * 5, yy);
    }
    ctx.stroke();
  } else {
    // mop and brush: a handle and a head of fibres
    const head = kind === 'mop' ? mid : mid + Math.sin(x / (unit * 2.5)) * h * 0.25;
    const size = kind === 'mop' ? 1 : 0.62;
    ctx.strokeStyle = '#d7dee0';
    ctx.lineWidth = unit * 1.6 * size;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, head - unit * 3);
    ctx.lineTo(x + unit * 22 * size, head - unit * 36 * size);
    ctx.stroke();
    ctx.strokeStyle = '#f2ead6';
    ctx.lineWidth = unit * 1.1 * size;
    for (let i = -6; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * unit * 1.3 * size, head - unit * 2);
      ctx.lineTo(x + i * unit * 1.9 * size, head + unit * 5 * size);
      ctx.stroke();
    }
    ctx.fillStyle = '#641c28';
    ctx.beginPath();
    ctx.roundRect(x - unit * 10 * size, head - unit * 5 * size, unit * 20 * size, unit * 4.5 * size, unit * 2 * size);
    ctx.fill();
  }
  ctx.restore();
}

/** wash water turning in the drum */
function swirl(ctx: Ctx, x0: number, y0: number, bw: number, bh: number, p: number) {
  const on = span(p, 0.3, 0.5) * (1 - span(p, 0.92, 1));
  if (on <= 0) return;
  ctx.save();
  ctx.translate(x0 + bw / 2, y0 + bh / 2);
  ctx.rotate(p * 16);
  ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const r = (Math.min(bw, bh) / 2) * (0.25 + i * 0.12);
    for (const [colour, dy, wide] of [['rgba(10,30,40,', 2.5, 1], ['rgba(255,255,255,', 0, 0.6]] as const) {
      ctx.strokeStyle = `${colour}${0.55 * on})`;
      ctx.lineWidth = (2 + (i % 3) * 2) * wide;
      ctx.beginPath();
      ctx.arc(0, dy, r, i * 1.3, i * 1.3 + 1.2 + on);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** cream laid down in passes, then a soft layer that stays */
function cream(ctx: Ctx, x0: number, y0: number, bw: number, bh: number, p: number) {
  const laid = ease(span(p, 0.2, 0.7));
  const soak = ease(span(p, 0.68, 0.92));
  if (laid <= 0) return;
  const rows = 4;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < rows; i++) {
    const t = clamp(laid * rows - i);
    if (!t) continue;
    const y = y0 + (i + 0.5) * (bh / rows);
    const dir = i % 2 ? -1 : 1;
    const from = x0 + bw * (dir > 0 ? 0.1 : 0.9);
    // one pass of the hand: a few uneven, soft streaks
    for (let j = 0; j < 7; j++) {
      const off = (j - 3) * (bh / rows) * 0.11;
      const reach = bw * 0.8 * t * (0.86 + ((j * 0.618) % 1) * 0.14);
      ctx.strokeStyle = `rgba(255,252,244,${(0.34 - soak * 0.27) * (1 - Math.abs(j - 3) / 6)})`;
      ctx.lineWidth = (bh / rows) * (0.16 + (j % 3) * 0.05);
      ctx.beginPath();
      ctx.moveTo(from, y + off);
      ctx.bezierCurveTo(from + dir * reach * 0.3, y + off - bh * 0.07, from + dir * reach * 0.65, y + off + bh * 0.05, from + dir * reach, y + off - bh * 0.015);
      ctx.stroke();
    }
  }
  // moisture held under the layer
  if (soak > 0) {
    ctx.strokeStyle = `rgba(255,255,255,${soak * 0.8})`;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.roundRect(x0, y0, bw * soak, bh, 24);
    ctx.stroke();
  }
  ctx.restore();
}

/** a plain pump bottle that slides in, is pressed, and dispenses onto the spot */
function pump(ctx: Ctx, w: number, h: number, tx: number, ty: number, p: number) {
  const inn = ease(span(p, 0.08, 0.18)) * (1 - ease(span(p, 0.42, 0.52)));
  if (inn <= 0) return;
  const s = Math.min(w, h) / 100;
  const press = Math.sin(span(p, 0.19, 0.27) * Math.PI) + Math.sin(span(p, 0.29, 0.37) * Math.PI);
  const x = w - 17 * s + (1 - inn) * 34 * s;
  const y = 10 * s;
  ctx.save();
  ctx.fillStyle = '#f6f1e4';
  ctx.strokeStyle = '#c7a34a';
  ctx.lineWidth = s * 0.5;
  ctx.beginPath();
  ctx.roundRect(x - 9 * s, y + 13 * s, 18 * s, 30 * s, 5 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#641c28';
  ctx.fillRect(x - 9 * s, y + 23 * s, 18 * s, 10 * s);
  ctx.fillStyle = '#c7a34a';
  ctx.fillRect(x - 4 * s, y + 8 * s, 8 * s, 5 * s);
  ctx.fillRect(x - 1.2 * s, y + (press * 2.5 + 1) * s, 2.4 * s, 8 * s);
  ctx.beginPath();
  ctx.roundRect(x - 13 * s, y + (press * 2.5 - 1) * s, 17 * s, 3.6 * s, 1.5 * s);
  ctx.fill();
  // the ribbon of liquid from the nozzle to the spot
  const flow = span(p, 0.2, 0.3);
  const stop = span(p, 0.38, 0.45);
  if (flow > stop) {
    const nx = x - 12 * s, ny = y + (press * 2.5 + 2) * s;
    const at = (t: number): [number, number] => [nx + (tx - nx) * t, ny + (ty - ny) * t * t];
    ctx.strokeStyle = 'rgba(236,250,246,.92)';
    ctx.lineWidth = 2.6 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(...at(stop));
    for (let t = stop; t <= flow; t += 0.05) ctx.lineTo(...at(t));
    ctx.stroke();
    ctx.fillStyle = 'rgba(236,250,246,.9)';
    ctx.beginPath();
    ctx.ellipse(tx, ty, 9 * s * flow, 4.5 * s * flow, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/** foam gathers in clumps of packed bubbles, then is rinsed away */
function foam(ctx: Ctx, v: View, demo: Demo, x0: number, y0: number, bw: number, bh: number, p: number, sweep: number) {
  const grow = ease(span(p, 0.4, 0.6));
  if (!grow) return;
  const rand = seeded(211);
  const size = v.unit * 1.15;
  for (let c = 0; c < 9; c++) {
    const [cx, cy] = demo.water ? onSurface(v, demo.water, c * 3 + 1, 27) : [x0 + bw * ((c * 0.618 + 0.1) % 1), y0 + bh * ((c * 0.755 + 0.2) % 1)];
    const gone = clamp(sweep * 1.8 - rand() * 0.8);
    for (let i = 0; i < 46; i++) {
      const a = rand() * TAU, far = Math.sqrt(rand()) * size * 4.2;
      const r = size * (0.18 + rand() ** 2 * 0.85);
      bubble(ctx, cx + Math.cos(a) * far * grow, cy + Math.sin(a) * far * 0.6 * grow + gone * bh * 0.22, r * grow * (1 - gone * 0.5), grow * (1 - gone));
    }
  }
}

/** the cleaning itself, on top of the product photo */
function scene(ctx: Ctx, v: View, demo: Demo, blobs: Blob[], p: number) {
  const { w, h } = v;
  const [ax, ay, aw, ah] = demo.area;
  const x0 = ax * w, y0 = ay * h, bw = aw * w, bh = ah * h;
  // water scenes have six stages (the spray travels first); the others five
  const [a0, a1, a2] = demo.water && demo.water.kind !== 'skin' ? [0.42, 0.62, 0.86] : [0.36, 0.62, 0.9];
  const act = ease(span(p, a0, a1));
  const sweep = ease(span(p, a1, a2));
  // a cloth, mop or blade clears from left to right; water runs off downwards
  const tooled = demo.tool !== 'rinse' && demo.tool !== 'swirl';
  const front = tooled ? x0 - bw * 0.1 + sweep * bw * 1.25 : x0 - bw;
  const size = Math.min(w, h) * (demo.soil === 'smudge' ? 0.095 : 0.05) * Math.min(Math.max(Math.sqrt(aw * ah * 2.4), 0.55), 1.1) * (demo.water?.kind === 'floor' ? 0.7 : demo.water?.kind === 'utensil' ? 0.6 : demo.water?.kind === 'glass' && demo.soil === 'deposit' ? 0.75 : 1);
  const place = (b: Blob, i: number): [number, number] => (demo.water ? onSurface(v, demo.water, i, blobs.length) : [x0 + b.x * bw, y0 + b.y * bh]);

  // a dull film over the whole area
  if (sweep < 1) {
    ctx.save();
    ctx.globalAlpha = tooled ? 1 : 1 - sweep;
    ctx.beginPath();
    ctx.rect(Math.max(front, x0), y0, Math.max(x0 + bw - Math.max(front, x0), 0), bh);
    ctx.clip();
    const film = ctx.createRadialGradient(x0 + bw / 2, y0 + bh / 2, 0, x0 + bw / 2, y0 + bh / 2, Math.max(bw, bh) * 0.62);
    const tone = demo.soil === 'skin' ? '150,110,80' : demo.soil === 'dry' ? '150,112,86' : demo.soil === 'smudge' ? '220,228,230' : demo.soil === 'deposit' ? '196,180,140' : demo.soil === 'grease' ? '170,120,30' : '96,68,38';
    film.addColorStop(0, `rgba(${tone},${demo.soil === 'smudge' ? 0.42 : 0.22})`);
    film.addColorStop(1, `rgba(${tone},0)`);
    ctx.fillStyle = film;
    ctx.fillRect(x0, y0, bw, bh);
    ctx.restore();
  }

  // residue: whole, then loosened into crumbs, then carried off
  const marks = blobs.map((b, i) => {
    const [x, y] = place(b, i);
    const gone = tooled ? ease(clamp((front - x) / (bw * 0.14))) : ease(clamp(sweep * 1.7 - b.late * 0.7));
    return { b, x, y, gone, r: size * b.r };
  });
  marks.forEach(({ b, x, y, gone, r }) => {
    if (gone >= 1) return;
    const loose = ease(clamp(act * 1.4 - b.late * 0.4));
    ctx.save();
    ctx.translate(x + (tooled ? gone * bw * 0.1 : 0), y + (tooled ? 0 : gone * bh * 0.16));
    ctx.globalAlpha = (1 - gone) * (1 - loose * 0.55);
    residue(ctx, demo.soil, b, r * (1 - loose * 0.3));
    if (loose > 0 && demo.soil !== 'smudge') {
      ctx.globalAlpha = (1 - gone) * loose;
      ctx.fillStyle = SOIL[demo.soil][0];
      for (let i = 0; i < 5; i++) {
        const a = b.turn + (i / 5) * TAU;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * r * (0.6 + loose * 1.1), Math.sin(a) * r * (0.5 + loose * 0.9) - loose * r * 0.3, r * 0.24 * b.shape[i], r * 0.1 * b.shape[i + 1], a * 2, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  });

  if (demo.water) drawWater(ctx, v, demo.water, p, front);

  // surfactants gather on the residue, enzymes work through it
  const live = span(p, a0 - 0.02, a0 + 0.1) * (1 - span(p, a1 + 0.04, a1 + 0.2));
  if (live > 0) {
    const arrive = ease(span(p, a0 - 0.02, a1 - 0.06));
    marks.filter((_, i) => i % 3 === 0).slice(0, 7).forEach(({ b, x, y, r }, i) => {
      if (demo.surfactants) {
        for (let k = 0; k < 5; k++) {
          const a = b.turn + (k / 5) * TAU;
          const far = r * (1.05 + (1 - arrive) * 3.2);
          surfactant(ctx, x + Math.cos(a) * far, y + Math.sin(a) * far * 0.8, a, Math.max(size * 0.2, 3.5), live);
        }
      }
      if (demo.enzymes && i % 2 === 0) {
        const a = b.turn + act * 2.4;
        const far = r * (0.75 + (1 - arrive) * 3);
        enzyme(ctx, x + Math.cos(a) * far, y + Math.sin(a) * far * 0.8, a + Math.PI, Math.max(size * 0.45, 6), 0.25 + Math.abs(Math.sin(p * 40 + i)) * 0.55, live);
      }
    });
  }

  if (demo.foam) foam(ctx, v, demo, x0, y0, bw, bh, p, sweep);
  if (demo.tool === 'swirl') swirl(ctx, x0, y0, bw, bh, p);
  if (demo.tool === 'spread') cream(ctx, x0, y0, bw, bh, p);
  if (demo.pump) pump(ctx, w, h, x0 + bw * 0.55, y0 + bh * 0.4, p);
  tool(ctx, demo.tool, front, y0, y0 + bh, w, span(p, a1 - 0.02, a1 + 0.04) * (1 - span(p, a2 - 0.02, a2 + 0.03)));

  // a few glints once the surface is clear
  const shine = span(p, 0.9, 0.97);
  if (shine > 0) {
    ctx.strokeStyle = `rgba(255,255,255,${shine})`;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ([[0.28, 0.3, 1], [0.72, 0.55, 0.7], [0.5, 0.78, 0.5]] as const).forEach(([sx, sy, s]) => {
      const x = x0 + sx * bw, y = y0 + sy * bh, r = Math.min(w, h) * 0.035 * s * shine;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r);
      ctx.lineTo(x, y + r);
      ctx.stroke();
    });
  }
}

/** a soft pod: a film pouch holding two liquids, in the site's colours */
function podShape(ctx: Ctx, r: number, filmAlpha: number, fill: number, [light, dark] = ['#b8606f', '#4d121c']) {
  ctx.save();
  if (fill > 0) {
    ctx.globalAlpha = fill;
    const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.1);
    g.addColorStop(0, '#fff7df');
    g.addColorStop(1, '#d9b868');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.74, 0, 0, TAU);
    ctx.fill();
    const wine = ctx.createLinearGradient(-r, -r, r, r);
    wine.addColorStop(0, light);
    wine.addColorStop(1, dark);
    ctx.fillStyle = wine;
    ctx.beginPath();
    ctx.moveTo(-r * 0.86, r * 0.3);
    ctx.bezierCurveTo(-r * 0.2, -r * 0.3, r * 0.05, r * 0.45, r * 0.9, -r * 0.3);
    ctx.bezierCurveTo(r * 0.95, r * 0.5, r * 0.2, r * 0.82, -r * 0.86, r * 0.3);
    ctx.fill();
  }
  ctx.globalAlpha = filmAlpha;
  ctx.strokeStyle = 'rgba(255,255,255,.85)';
  ctx.lineWidth = Math.max(r * 0.035, 1.5);
  ctx.setLineDash(filmAlpha < 0.75 ? [r * 0.14, r * 0.12 * (1 - filmAlpha) * 3] : []);
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.14, r * 0.9, 0, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.42, -r * 0.42, r * 0.26, r * 0.1, -0.55, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/** the pod's own scene: it drops into water, the film dissolves, the contents disperse */
function pod(ctx: Ctx, v: View, p: number, liquid?: [string, string]) {
  const { w, h } = v;
  const cover = 1 - ease(span(p, 0.66, 0.8));
  if (cover <= 0) return;
  ctx.save();
  ctx.globalAlpha = cover;
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#4a1520');
  bg.addColorStop(1, '#22080e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  const level = h * 0.36;
  const water = ctx.createLinearGradient(0, level, 0, h);
  water.addColorStop(0, 'rgba(222,200,200,.42)');
  water.addColorStop(1, 'rgba(160,110,118,.5)');
  ctx.fillStyle = water;
  const splash = Math.sin(span(p, 0.14, 0.3) * Math.PI);
  ctx.beginPath();
  ctx.moveTo(0, level);
  for (let x = 0; x <= w; x += w / 24) ctx.lineTo(x, level + Math.sin((x / w) * 14 + p * 22) * h * 0.006 * (1 + splash * 3));
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= w; x += w / 48) ctx.lineTo(x, level + Math.sin((x / w) * 14 + p * 22) * h * 0.006 * (1 + splash * 3));
  ctx.stroke();
  // light thrown about under the surface
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 16; i++) {
    const lx = ((i * 0.618) % 1) * w + Math.sin(p * 12 + i) * 8, ly = level + 14 + ((i * 0.755) % 1) * (h - level - 20);
    ctx.strokeStyle = `rgba(255,255,255,${0.08 + 0.1 * Math.abs(Math.sin(i + p * 9))})`;
    ctx.beginPath();
    ctx.moveTo(lx - w * 0.04, ly);
    ctx.bezierCurveTo(lx - w * 0.015, ly - 8, lx + w * 0.015, ly + 8, lx + w * 0.045, ly - 2);
    ctx.stroke();
  }

  const fall = ease(span(p, 0.06, 0.24));
  const melt = ease(span(p, 0.26, 0.52));
  const x = w / 2;
  const y = h * 0.2 + fall * h * 0.4;
  const r = Math.min(w, h) * 0.17;

  // contents drifting out into the water
  const out = ease(span(p, 0.3, 0.66));
  if (out > 0) {
    // threads of the two liquids unwinding into the water, as dye does
    const rand = seeded(47);
    ctx.lineCap = 'round';
    for (let i = 0; i < 34; i++) {
      const a = rand() * TAU, curl = (rand() - 0.5) * 2.2;
      const far = (0.6 + rand() * 2.2) * r * out;
      const at = (t: number): [number, number] => {
        const turn = a + curl * t + Math.sin(p * 9 + i) * 0.12;
        return [x + Math.cos(turn) * far * t * 1.2, Math.max(y + Math.sin(turn) * far * t * 0.85 + t * t * r * 0.5, level + 8)];
      };
      const tone = i % 2 ? '251,231,174' : '226,128,146';
      for (let k = 1; k <= 7; k++) {
        const [px, py] = at(k / 7);
        const puff = r * (0.12 + k * 0.05) * (0.4 + out);
        const g = ctx.createRadialGradient(px, py, 0, px, py, puff);
        g.addColorStop(0, `rgba(${tone},${0.17 * (1 - k / 9) * (1 - out * 0.3)})`);
        g.addColorStop(1, `rgba(${tone},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(px - puff, py - puff, puff * 2, puff * 2);
      }
    }

    const cloud = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2 * out + 1);
    cloud.addColorStop(0, `rgba(232,196,150,${0.4 * out})`);
    cloud.addColorStop(1, 'rgba(232,196,150,0)');
    ctx.fillStyle = cloud;
    ctx.fillRect(0, level, w, h - level);
  }

  // pieces of the outer layer coming away
  const shed = ease(span(p, 0.28, 0.6));
  if (shed > 0 && shed < 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = `rgba(255,255,255,${(1 - shed) * cover})`;
    ctx.lineWidth = Math.max(r * 0.06, 2);
    ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      ctx.save();
      ctx.translate(Math.cos(a) * r * shed * 1.5, Math.sin(a) * r * shed * 1.2);
      ctx.rotate((i % 2 ? 1 : -1) * shed * 1.4);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.14, r * 0.9, 0, a - 0.26, a + 0.26);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // water thrown up as the pod goes in
  const hit = span(p, 0.13, 0.27);
  if (hit > 0 && hit < 1) {
    for (let i = 0; i < 14; i++) {
      const side = (i / 13) * 2 - 1;
      drop(ctx, v, { x: x + side * r * (0.6 + hit * 2.2), y: level - Math.sin(hit * Math.PI) * r * (1.5 - Math.abs(side) * 0.6) - (i % 3) * 4, r: r * (0.05 + (i % 4) * 0.025), seed: i, squash: 1.2, angle: side * 0.6, alpha: cover * (1 - hit) });
    }
  }

  ctx.translate(x, y);
  ctx.rotate((1 - fall) * -0.5 + Math.sin(p * 9) * 0.05);
  podShape(ctx, r * (1 - melt * 0.35), cover * (1 - melt), cover * (1 - ease(span(p, 0.34, 0.56))), liquid);
  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const t = (span(p, 0.2, 0.66) * 1.6 + i * 0.137) % 1;
    if (p < 0.2) break;
    bubble(ctx, x + Math.sin(i * 2.4) * r * 1.6, y - t * (y - level), 2.5 + (i % 4) * 2, cover * Math.sin(t * Math.PI));
  }
}

/**
 * Fragrance: the whole photo is drawn here so the view can move across the bottle. "mist" rises into
 * an arched window, closes in on the cap, sprays and lets scent orbit; "ribbon" assembles from
 * upright slices, turns into place and releases rising ribbons inside widening frames.
 */
function fragrance(ctx: Ctx, w: number, h: number, demo: Demo, img: HTMLImageElement, p: number) {
  const { style, nozzle } = demo.fragrance!;
  const bg = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, Math.max(w, h) * 0.75);
  bg.addColorStop(0, '#7a2434');
  bg.addColorStop(1, '#22080e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  if (!img.naturalWidth) return;
  // the card that holds the photo, and where the nozzle falls on it
  const ch = h * 0.92, cw = Math.min(ch * (800 / 840), w * 0.8), cx = (w - cw) / 2, cy = (h - ch) / 2;
  const k = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const iw = img.naturalWidth * k, ih = img.naturalHeight * k;
  const nx = cx + (cw - iw) / 2 + nozzle[0] * iw, ny = cy + (ch - ih) / 2 + nozzle[1] * ih;
  const s = Math.min(w, h) / 100;
  const photo = (zoom: number, turn = 0) => {
    ctx.save();
    ctx.translate(nx, ny);
    ctx.scale(zoom, zoom);
    ctx.translate(-nx, -ny);
    ctx.translate(w / 2, h / 2);
    ctx.rotate(turn);
    ctx.translate(-w / 2, -h / 2);
    ctx.drawImage(img, cx + (cw - iw) / 2, cy + (ch - ih) / 2, iw, ih);
    ctx.restore();
  };
  const close = ease(span(p, 0.2, 0.36)) * (1 - ease(span(p, 0.46, 0.6)));

  if (style === 'mist') {
    const rise = ease(span(p, 0.02, 0.2));
    ctx.save();
    ctx.translate(0, (1 - rise) * h * 0.42);
    const arch = Math.min(cw / 2, ch * 0.4) * (1 - span(p, 0.2, 0.3));
    ctx.beginPath();
    ctx.roundRect(cx, cy, cw, ch, [arch + 18, arch + 18, 18, 18]);
    ctx.clip();
    photo(1 + close * 1.3);
    ctx.restore();
  } else {
    const slices = 6;
    const turn = (1 - ease(span(p, 0.2, 0.46))) * -0.2;
    for (let i = 0; i < slices; i++) {
      const t = ease(clamp(span(p, 0, 0.24) * 1.6 - i * 0.12));
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx + (i * cw) / slices, cy, cw / slices + 1, ch);
      ctx.clip();
      ctx.translate(0, (1 - t) * (i % 2 ? h : -h) * 0.45);
      photo(1 + close * 0.7, turn);
      ctx.restore();
    }
  }

  // the cap, ringed and named while the view is close
  if (close > 0.05) {
    ctx.strokeStyle = `rgba(232,206,140,${close})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(nx, ny + 3 * s, 16 * s * close, 0, TAU);
    ctx.moveTo(nx + 16 * s * close, ny + 3 * s);
    ctx.lineTo(nx + 30 * s, ny + 3 * s);
    ctx.stroke();
    ctx.fillStyle = `rgba(255,248,230,${close})`;
    ctx.font = `700 ${4.2 * s}px sans-serif`;
    ctx.fillText('Atomiser', nx + 31 * s, ny + 4.5 * s);
  }

  if (style === 'mist') {
    // a widening cone of fine droplets
    const spray = span(p, 0.56, 0.66);
    if (spray > 0) {
      const rand = seeded(29);
      const fade = 1 - span(p, 0.9, 1) * 0.6;
      for (let i = 0; i < 420; i++) {
        const delay = rand(), angle = -0.12 + (rand() - 0.5) * 0.9, speed = 0.5 + rand() * 0.7, size = 0.25 + rand() * 0.7;
        const age = clamp((p - 0.56 - delay * 0.16) / 0.22);
        if (!age) continue;
        const far = (1 - (1 - age) ** 2) * w * 0.55 * speed;
        ctx.fillStyle = `rgba(255,244,214,${(1 - age * 0.8) * 0.85 * fade})`;
        ctx.beginPath();
        ctx.arc(nx + Math.cos(angle) * far, ny + Math.sin(angle) * far + age * age * 14 * s, size * s * (0.6 + age), 0, TAU);
        ctx.fill();
      }
    }
    // the scent: beads travelling on three rings
    const scent = ease(span(p, 0.74, 0.92));
    if (scent > 0) {
      for (let ring = 0; ring < 3; ring++) {
        const rx = w * (0.24 + ring * 0.09) * scent, ry = h * (0.09 + ring * 0.035) * scent, y = h * (0.45 + ring * 0.12);
        ctx.strokeStyle = `rgba(232,206,140,${0.75 * scent})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(w / 2, y, rx, ry, -0.16, 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05 + p * 14 * (ring % 2 ? -1 : 1);
          const cos = Math.cos(-0.16), sin = Math.sin(-0.16);
          const [ex, ey] = [Math.cos(a) * rx, Math.sin(a) * ry];
          glint(ctx, w / 2 + ex * cos - ey * sin, y + ex * sin + ey * cos, (1 + (i % 3) * 0.5) * s, scent);
        }
      }
    }
  } else {
    // ribbons of scent drawn upwards from the nozzle
    const grow = ease(span(p, 0.48, 0.86));
    if (grow > 0) {
      ctx.lineCap = 'round';
      ['232,206,140', '236,170,180', '255,248,230', '199,163,74'].forEach((tone, r) => {
        const at = (t: number): [number, number] => [
          nx + t * w * (0.12 + r * 0.14) + Math.sin(t * (7 + r) + r * 2 + p * 9) * w * 0.055 * t,
          ny - Math.sin(t * Math.PI) * h * 0.1 + t * t * h * (0.14 + r * 0.19),
        ];
        ctx.strokeStyle = `rgba(${tone},.8)`;
        ctx.lineWidth = (2.6 - r * 0.3) * s * 0.8;
        ctx.beginPath();
        ctx.moveTo(...at(0));
        for (let t = 0.03; t <= grow; t += 0.03) ctx.lineTo(...at(t));
        ctx.stroke();
        for (let i = 1; i <= 7; i++) {
          const [x, y] = at((grow * i) / 7.5);
          glint(ctx, x + Math.sin(i * 3 + r) * 3 * s, y + Math.cos(i * 2) * 3 * s, (0.8 + (i % 3) * 0.6) * s, grow);
        }
      });
    }
    const frames = span(p, 0.74, 1);
    if (frames > 0) {
      for (let i = 0; i < 3; i++) {
        const t = ease(clamp(frames * 1.5 - i * 0.22));
        const grow2 = (10 + i * 7) * s * t;
        ctx.strokeStyle = `rgba(232,206,140,${t * (0.8 - i * 0.22)})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx - grow2 * 0.6, cy + 8 * s - grow2 * 0.4, cw + grow2 * 1.2, ch - 16 * s + grow2 * 0.8);
      }
    }
  }
}

export function paint(ctx: Ctx, w: number, h: number, demo: Demo, blobs: Blob[], p: number, img?: HTMLImageElement) {
  ctx.clearRect(0, 0, w, h);
  const v = view(w, h, img);
  if (demo.fragrance && img) {
    fragrance(ctx, w, h, demo, img, p);
  } else if (demo.pod) {
    // the photo appears once the pod has dissolved, and the last part shows the solution in use
    if (p > 0.55) scene(ctx, v, demo, blobs, clamp(0.2 + ((p - 0.55) / 0.45) * 0.8));
    pod(ctx, v, p * 1.2, demo.liquid);
  } else {
    scene(ctx, v, demo, blobs, p);
  }
}

/** which caption goes with p */
export const stageAt = (demo: Demo, p: number) => {
  const cuts = demo.pod ? [0.08, 0.2, 0.38, 0.57, 0.9] : demo.stages.length === 6 ? [0.1, 0.24, 0.42, 0.62, 0.88] : [0.14, 0.38, 0.62, 0.9];
  return cuts.filter((c) => p >= c).length;
};
