'use client';

import { useEffect, useState, type CSSProperties } from 'react';

const v = (o: Record<string, string | number>) => o as CSSProperties;
const HOLD = 3800; // how long each stage holds the light, in ms

// Order and names follow the journey further down the page; each picture is drawn in a 200 × 200 circle.
const STAGES = [
  {
    name: 'Renewable materials',
    text: 'Bioconversion starts from readily renewable materials.',
    // a sprout rising from grain
    art: (
      <>
        <path className="sc-ground" d="M28 150q72 -16 144 0" />
        <path className="sc-draw sc-stem" pathLength="1" d="M100 148C100 122 96 100 102 72" />
        <path className="sc-leaf" d="M100 106C76 108 58 94 54 72C80 68 98 82 100 106Z" />
        <path className="sc-leaf sc-leaf-b" d="M101 86C104 62 122 46 148 48C146 74 128 88 101 86Z" />
        <path className="sc-draw sc-root" pathLength="1" d="M100 150q-4 14 -18 22M100 150q6 16 2 28M100 150q12 10 24 16" />
        {[[66, 152, -20], [82, 160, 25], [128, 156, -30], [144, 148, 18]].map(([x, y, a], i) => <ellipse key={i} className="sc-seed" style={v({ '--i': i })} cx={x} cy={y} rx="8" ry="4.500" transform={`rotate(${a} ${x} ${y})`} />)}
      </>
    ),
  },
  {
    name: 'Bacillus strains',
    text: 'We work with high-performing Bacillus species.',
    // rod-shaped cells; the middle one divides
    art: (
      <>
        {[[56, 54, 28], [152, 62, -34], [58, 148, -18], [146, 146, 42]].map(([x, y, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
            <g className="sc-drift" style={v({ '--i': i })}>
              <path className="sc-tail" d="M-20 0q-7 -7 -12 0t-12 0" />
              <rect className="sc-rod" x="-20" y="-9" width="40" height="18" rx="9" />
            </g>
          </g>
        ))}
        {[-1, 1].map((side) => (
          <g key={side} className="sc-half" style={v({ '--side': side })}>
            <rect className="sc-rod" x={side < 0 ? 62 : 100} y="86" width="38" height="28" rx="14" />
            <circle className="sc-spore" cx={side < 0 ? 78 : 122} cy="100" r="6" />
          </g>
        ))}
      </>
    ),
  },
  {
    name: 'Fermentation',
    text: 'Fermentation produces high-quality microbial products at scale.',
    // a stirred vessel with rising bubbles
    art: (
      <>
        <path className="sc-broth" d="M62 100q19 -9 38 0t38 0v38q0 24 -38 24t-38 -24z" />
        <path className="sc-draw sc-vessel" pathLength="1" d="M62 58v80q0 24 38 24t38 -24V58M54 58h92" />
        <path className="sc-shaft" d="M100 36v94" />
        <g className="sc-blades"><ellipse cx="86" cy="132" rx="14" ry="4.500" /><ellipse cx="114" cy="132" rx="14" ry="4.500" /></g>
        {[[76, 148, 5], [90, 136, 3.5], [112, 150, 4], [124, 138, 6], [100, 156, 3], [82, 122, 2.5], [118, 118, 3]].map(([x, y, r], i) => <circle key={i} className="sc-bubble" style={v({ '--i': i })} cx={x} cy={y} r={r} />)}
      </>
    ),
  },
];

// centres of the three lenses are (13,18), (29,54), (13,90) in a 100 × 108 box
const LINKS = ['M13 31C13 42 29 30 29 41', 'M29 67C29 78 13 66 13 77'];

const Letters = ({ text, from }: { text: string; from: number }) => (
  <>{[...text].map((c, i) => <span key={i} className="abh-letter" style={v({ '--i': from + i })}>{c}</span>)}</>
);

export default function Hero() {
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const [still, setStill] = useState(false); // reduced motion: everything shown, nothing cycles

  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setStill(q.matches);
    set();
    q.addEventListener('change', set);
    return () => q.removeEventListener('change', set);
  }, []);

  // the first stage waits for the entrance to finish
  useEffect(() => {
    if (paused || still) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STAGES.length), HOLD);
    return () => clearTimeout(t);
  }, [paused, still, step]);

  return (
    <section className="abh" aria-labelledby="ab-title" data-paused={paused || undefined}>
      <div className="ab-wrap abh-grid">
        <div className="abh-copy">
          <h1 id="ab-title">
            <span className="sr-only">About Synthia Biotech</span>
            <span aria-hidden>
              <span className="abh-kicker"><span>About</span></span>
              <span className="abh-name"><Letters text="Synthia" from={0} /></span>
              <span className="abh-name abh-gold"><span>Biotech</span></span>
            </span>
          </h1>

          <h2 className="abh-motto">
            <span className="abh-line"><span>From <em>Nature
              <svg viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden><path pathLength="1" d="M2 10C30 3 58 3 76 7s30 4 42 -3" /></svg>
            </em></span></span>{' '}
            <span className="abh-line"><span>to Scientific <em>Innovation</em></span></span>
          </h2>

          <p className="abh-tag">Innovating nature, empowering industries. Driven by science, powered by nature.</p>
          <a href="#story" className="abh-story link-btn">Our story</a>
        </div>

        <div className="abh-stage">
          <div className="abh-flow">
            <svg className="abh-links" viewBox="0 0 100 108" aria-hidden>
              {LINKS.map((d, i) => (
                <g key={d} data-on={still || step > i || undefined}>
                  <path className="abh-track" d={d} />
                  <path className="abh-wire" pathLength="1" d={d} />
                </g>
              ))}
            </svg>
            <ol>
              {STAGES.map((s, i) => (
                <li key={s.name} style={v({ '--n': i })} data-on={still || i === step || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && setStep(i)}>
                  <button type="button" className="abh-lens" onClick={() => setStep(i)} aria-label={`Show stage ${i + 1}: ${s.name}`} aria-current={i === step ? 'step' : undefined}>
                    <svg viewBox="0 0 200 200" aria-hidden>{s.art}</svg>
                    <svg className="abh-ring" viewBox="0 0 100 100" aria-hidden><circle cx="50" cy="50" r="49" pathLength="1" /></svg>
                  </button>
                  <div className="abh-label">
                    <b aria-hidden>0{i + 1}</b>
                    <h3>{s.name}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <button type="button" className="abh-pause icon-btn" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play background motion' : 'Pause background motion'}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
          <path d={paused ? 'M8 5l11 7-11 7z' : 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z'} />
        </svg>
      </button>
    </section>
  );
}
