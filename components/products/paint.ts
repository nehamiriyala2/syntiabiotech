/**
 * Draws one moment of a demonstration. Everything follows from the progress p (0 to 1), so the
 * same drawing runs forwards and backwards with the scroll and nothing animates on its own.
 */
import { seeded } from '@/components/motion/Particles';
import type { Demo } from './demos';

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
  if (soil === 'dirt') {
    // grit: a faint smear under many small uneven grains
    ctx.fillStyle = 'rgba(96,68,38,.28)';
    blobPath(ctx, b, r);
    ctx.fill();
    for (let i = 0; i < 26; i++) {
      const a = b.turn + i * 2.39996;
      const far = r * 1.25 * Math.sqrt((i + 0.5) / 26);
      const s = b.shape[i % b.shape.length];
      ctx.fillStyle = i % 4 ? core : 'rgba(150,112,66,.85)';
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * far * s, Math.sin(a) * far * 0.75 * s, r * 0.13 * s, r * 0.08 * s, a, 0, TAU);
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

function bubble(ctx: Ctx, x: number, y: number, r: number, alpha: number) {
  if (r < 0.5 || alpha <= 0) return;
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, `rgba(255,255,255,${0.85 * alpha})`);
  g.addColorStop(0.55, `rgba(225,244,250,${0.22 * alpha})`);
  g.addColorStop(1, `rgba(255,255,255,${0.6 * alpha})`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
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
  if (kind === 'rinse') {
    ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const sx = x + Math.sin(i * 2.1) * unit * 4;
      const g = ctx.createLinearGradient(0, 0, 0, bottom);
      g.addColorStop(0, 'rgba(190,228,245,0)');
      g.addColorStop(1, 'rgba(190,228,245,.85)');
      ctx.strokeStyle = g;
      ctx.lineWidth = unit * (0.7 + (i % 3) * 0.45);
      ctx.beginPath();
      ctx.moveTo(sx + (i - 4) * unit * 1.4 - unit * 8, Math.max(top - h * 0.7, 0));
      ctx.quadraticCurveTo(sx + (i - 4) * unit, top, sx + (i - 4) * unit * 0.8, mid + ((i * 7) % 5) * unit * 4);
      ctx.stroke();
    }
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

/** the cleaning itself, on top of the product photo */
function scene(ctx: Ctx, w: number, h: number, demo: Demo, blobs: Blob[], p: number) {
  const [ax, ay, aw, ah] = demo.area;
  const x0 = ax * w, y0 = ay * h, bw = aw * w, bh = ah * h;
  const spread = ease(span(p, 0.14, 0.36));
  const act = ease(span(p, 0.36, 0.62));
  const sweep = ease(span(p, 0.62, 0.9));
  const front = x0 - bw * 0.1 + sweep * bw * 1.25;
  const size = Math.min(w, h) * (demo.soil === 'smudge' ? 0.095 : 0.05) * Math.min(Math.max(Math.sqrt(aw * ah * 2.4), 0.55), 1.1);

  // a dull film over the whole area, cleared behind the tool
  if (sweep < 1) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(Math.max(front, x0), y0, Math.max(x0 + bw - Math.max(front, x0), 0), bh);
    ctx.clip();
    const film = ctx.createRadialGradient(x0 + bw / 2, y0 + bh / 2, 0, x0 + bw / 2, y0 + bh / 2, Math.max(bw, bh) * 0.62);
    const tone = demo.soil === 'smudge' ? '220,228,230' : demo.soil === 'deposit' ? '196,180,140' : demo.soil === 'grease' ? '170,120,30' : '96,68,38';
    film.addColorStop(0, `rgba(${tone},${demo.soil === 'smudge' ? 0.42 : 0.22})`);
    film.addColorStop(1, `rgba(${tone},0)`);
    ctx.fillStyle = film;
    ctx.fillRect(x0, y0, bw, bh);
    ctx.restore();
  }

  // the solution spreading out from where it lands
  const wet = spread * (1 - span(p, 0.82, 0.96));
  if (wet > 0) {
    ctx.save();
    ctx.translate(x0 + bw * 0.5, y0 + bh * 0.5);
    ctx.scale(1, bh / bw);
    const r = bw * (0.12 + spread * 0.48);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, `rgba(170,222,232,${0.34 * wet})`);
    g.addColorStop(0.78, `rgba(170,222,232,${0.24 * wet})`);
    g.addColorStop(1, 'rgba(170,222,232,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // residue: whole, then loosened into pieces, then carried off by the tool
  for (const b of blobs) {
    const x = x0 + b.x * bw;
    const y = y0 + b.y * bh;
    const r = size * b.r;
    const gone = ease(clamp((front - x) / (bw * 0.14)));
    if (gone >= 1) continue;
    const loose = ease(clamp(act * 1.4 - b.late * 0.4));
    ctx.save();
    ctx.translate(x + gone * bw * 0.1, y + (demo.tool === 'rinse' ? gone * bh * 0.18 : 0));
    ctx.globalAlpha = (1 - gone) * (1 - loose * 0.55);
    residue(ctx, demo.soil, b, r * (1 - loose * 0.3));
    if (loose > 0 && demo.soil !== 'smudge') {
      ctx.globalAlpha = (1 - gone) * loose;
      ctx.fillStyle = SOIL[demo.soil][0];
      for (let i = 0; i < 5; i++) {
        const a = b.turn + (i / 5) * TAU;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * (0.6 + loose * 1.1), Math.sin(a) * r * (0.5 + loose * 0.9) - loose * r * 0.5, r * 0.22 * b.shape[i], 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // drops of solution arriving
  if (p > 0.1 && p < 0.42) {
    const fall = span(p, 0.1, 0.42);
    ctx.fillStyle = 'rgba(196,232,244,.9)';
    for (let i = 0; i < 12; i++) {
      const t = (fall * 2.4 + i * 0.173) % 1;
      const x = x0 + bw * (0.18 + ((i * 0.37) % 0.64));
      const y = y0 + bh * 0.45 - (1 - t) * Math.min(h * 0.42, y0 + bh * 0.45);
      ctx.globalAlpha = Math.sin(t * Math.PI);
      ctx.beginPath();
      ctx.ellipse(x, y, size * 0.14, size * 0.3, 0, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // surfactants gather on the residue, enzymes work through it
  const live = span(p, 0.32, 0.46) * (1 - span(p, 0.7, 0.86));
  if (live > 0) {
    const arrive = ease(span(p, 0.32, 0.55));
    blobs.filter((_, i) => i % 3 === 0).slice(0, 7).forEach((b, i) => {
      const x = x0 + b.x * bw;
      const y = y0 + b.y * bh;
      const r = size * b.r;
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

  // foam builds up, then rinses away
  if (demo.foam) {
    const grow = ease(span(p, 0.3, 0.6));
    for (let i = 0; i < 60; i++) {
      const fx = ((i * 0.6180339) % 1);
      const fy = ((i * 0.7548776) % 1);
      const x = x0 + fx * bw;
      const gone = clamp((front - x) / (bw * 0.18));
      bubble(ctx, x + gone * bw * 0.08, y0 + fy * bh - grow * size * 0.3, size * (0.18 + (i % 5) * 0.11) * grow, grow * (1 - gone));
    }
  }

  tool(ctx, demo.tool, front, y0, y0 + bh, w, span(p, 0.6, 0.66) * (1 - span(p, 0.88, 0.93)));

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
function pod(ctx: Ctx, w: number, h: number, p: number, liquid?: [string, string]) {
  const cover = 1 - ease(span(p, 0.66, 0.8));
  if (cover <= 0) return;
  ctx.save();
  ctx.globalAlpha = cover;
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#160d14');
  bg.addColorStop(1, '#08070c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  const level = h * 0.36;
  const water = ctx.createLinearGradient(0, level, 0, h);
  water.addColorStop(0, 'rgba(92,170,196,.55)');
  water.addColorStop(1, 'rgba(24,70,100,.75)');
  ctx.fillStyle = water;
  const splash = Math.sin(span(p, 0.14, 0.3) * Math.PI);
  ctx.beginPath();
  ctx.moveTo(0, level);
  for (let x = 0; x <= w; x += w / 24) ctx.lineTo(x, level + Math.sin((x / w) * 14 + p * 22) * h * 0.006 * (1 + splash * 3));
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.fill();

  const drop = ease(span(p, 0.06, 0.24));
  const melt = ease(span(p, 0.26, 0.52));
  const x = w / 2;
  const y = h * 0.2 + drop * h * 0.4;
  const r = Math.min(w, h) * 0.17;

  // contents drifting out into the water
  const out = ease(span(p, 0.3, 0.66));
  if (out > 0) {
    const rand = seeded(47);
    for (let i = 0; i < 110; i++) {
      const a = rand() * TAU;
      const far = (0.3 + rand() * 2.4) * r * out;
      const px = x + Math.cos(a) * far * 1.15 + Math.sin(p * 18 + i) * 3;
      const py = Math.max(y + Math.sin(a) * far * 0.85, level + 6);
      ctx.fillStyle = ['rgba(251,231,174,', 'rgba(216,120,136,', 'rgba(255,255,255,'][i % 3] + (0.75 - out * 0.25) + ')';
      ctx.beginPath();
      ctx.arc(px, py, 1.4 + rand() * 4, 0, TAU);
      ctx.fill();
    }
    const cloud = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2 * out + 1);
    cloud.addColorStop(0, `rgba(232,196,150,${0.4 * out})`);
    cloud.addColorStop(1, 'rgba(232,196,150,0)');
    ctx.fillStyle = cloud;
    ctx.fillRect(0, level, w, h - level);
  }

  ctx.translate(x, y);
  ctx.rotate((1 - drop) * -0.5 + Math.sin(p * 9) * 0.05);
  podShape(ctx, r * (1 - melt * 0.35), cover * (1 - melt), cover * (1 - ease(span(p, 0.34, 0.56))), liquid);
  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const t = (span(p, 0.2, 0.66) * 1.6 + i * 0.137) % 1;
    if (p < 0.2) break;
    bubble(ctx, x + Math.sin(i * 2.4) * r * 1.6, y - t * (y - level), 2 + (i % 4) * 1.6, cover * Math.sin(t * Math.PI));
  }
}

export function paint(ctx: Ctx, w: number, h: number, demo: Demo, blobs: Blob[], p: number) {
  ctx.clearRect(0, 0, w, h);
  if (demo.pod) {
    // the photo appears after the pod has dissolved, and the last part shows it in use
    if (p > 0.66) scene(ctx, w, h, demo, blobs, clamp((p - 0.66) / 0.34));
    pod(ctx, w, h, p, demo.liquid);
  } else {
    scene(ctx, w, h, demo, blobs, p);
  }
}

/** which caption goes with p */
export const stageAt = (demo: Demo, p: number) => {
  const cuts = demo.pod ? [0.12, 0.28, 0.5, 0.68] : [0.14, 0.38, 0.62, 0.9];
  return cuts.filter((c) => p >= c).length;
};
