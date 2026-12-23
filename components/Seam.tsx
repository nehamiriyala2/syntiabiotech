type Tone = 'wine' | 'warm' | 'sand';

const HEX = { wine: '#16090B', warm: '#FCFAF6', sand: '#F3EDE2' };
// Between dark and light, travel through crimson and blush so the blend never turns grey.
const WARM_PATH = ['#16090B', '#3a0e13 22%', '#741820 40%', '#b9585a 58%', '#e8c2ba 76%'];

/** Soft colour change between two sections as they scroll past. */
export default function Seam({ from, to }: { from: Tone; to: Tone }) {
  let stops = [HEX[from], HEX[to]];
  if (from === 'wine') stops = [...WARM_PATH, HEX[to]];
  else if (to === 'wine') {
    const up = WARM_PATH.map((s) => {
      const [c, at] = s.split(' ');
      return `${c} ${100 - parseInt(at ?? '0')}%`;
    }).reverse();
    stops = [HEX[from], ...up];
  }
  return <div aria-hidden className="h-32 md:h-48" style={{ background: `linear-gradient(${stops.join(', ')})` }} />;
}
