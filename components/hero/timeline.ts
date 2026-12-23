// The whole film is a pure function of scroll progress (0..1):
// stopping holds a frame, scrolling up plays it backwards.

export const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** 0 before `a`, 1 after `b`, eased in between. */
export const seg = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export type Store = {
  p: number;
  /** Set by the 3D scene so a scroll update can request one new frame. */
  invalidate?: () => void;
  /** Where the SVG emblem sits, in px from the canvas centre, and its ring radius. */
  emblem: { x: number; y: number; r: number };
};

export const CAPTIONS = [
  { from: 0, to: 0.14, still: 0.04, title: 'Oil clings.', text: 'It spreads over a surface and stays there.' },
  { from: 0.16, to: 0.31, still: 0.27, title: 'Meet Bacillus.', text: 'Rod-shaped bacteria, far too small to see.' },
  { from: 0.33, to: 0.48, still: 0.43, title: 'Molecules at work.', text: 'Some Bacillus strains make biosurfactants.' },
  { from: 0.5, to: 0.65, still: 0.63, title: 'Tails in. Heads out.', text: 'The molecules surround the oil and form micelles.' },
  { from: 0.67, to: 0.82, still: 0.78, title: 'Lifted away.', text: 'The oil breaks into small droplets and the surface clears.' },
  { from: 0.95, to: 1.01, still: 1, title: 'Synthia Biotech', text: 'Driven by science, powered by nature.' },
];
