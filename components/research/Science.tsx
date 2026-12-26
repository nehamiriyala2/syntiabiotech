'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CSSProperties, useEffect, useRef, useState } from 'react';
import Film, { Stills } from './Film';

// the wording of the middle stages follows the presentation's infographic;
// the first and last show the surface before the formulation arrives and at rinsing
const STEPS = [
  ['Oil, Grease & Organic Dirt', 'Oil, grease and organic dirt sit on the surface.', 'Residues on the surface'],
  ['The Solution Spreads', 'The formulation is designed to spread across the target surface and reach unwanted residues.', 'Good spreading and wetting'],
  ['Surfactants & Biosurfactants', 'Surfactants and biosurfactants interact with oily residues, contributing surface-active and emulsification functions.', 'Surfactants gathering on oily residues'],
  ['Selected Enzymes', 'Where appropriate, selected enzymes act on the organic residues they are able to break down.', 'Enzymes acting on matching residues'],
  ['Loosened & Dispersed', 'Targeted ingredients help loosen, emulsify, break down or disperse unwanted materials, depending on the formulation.', 'Residues emulsified and dispersed'],
  ['Rinsing Helps Removal', 'Rinsing helps carry the loosened contaminants away from the surface.', 'Loosened residues rinsed away'],
];
const LAST = STEPS.length;

// residues: [kind, x]. Each enzyme breaks only its own kind; plain soil is only lifted.
const RESIDUES: [string, number][] = [['protein', 90], ['fat', 230], ['starch', 370], ['soil', 505]];
const BITS = [[-30, -96], [6, -128], [34, -88], [-6, -68]];
const vars = (v: Record<string, string>) => v as CSSProperties;
// soft highlight that gives each body its volume
const BALLS: [string, string, string][] = [['protein', '#e3a6ae', '#7c2f3d'], ['fat', '#f3d488', '#94691a'], ['starch', '#bcc987', '#465020'], ['soil', '#a98c74', '#47362a'], ['surf', '#fbe7ae', '#a5822c'], ['bio', '#fdfaf1', '#cdb98a'], ['enz', '#b8606f', '#4d121c']];

function Shape({ kind }: { kind: string }) {
  if (kind === 'protein') return <>{[[-10, 0], [6, -8], [12, 6], [-2, 9]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="10" />)}</>;
  if (kind === 'fat') return <ellipse rx="30" ry="15" />;
  if (kind === 'starch') return <>{[[-15, 4], [0, -8], [15, 4]].map(([x, y]) => <path key={x} d={`M${x - 10} ${y}l5-9h10l5 9-5 9h-10z`} />)}</>;
  return <path d="M-24 8l8-18 16 6 14-10 12 22z" />;
}

function Scene({ step }: { step: number }) {
  const u = `s${step}`;
  return (
    <svg className="sci-svg" data-step={step} viewBox="0 0 600 330" role="img" aria-label={`Step ${step}: ${STEPS[step - 1][2]}`} style={vars(Object.fromEntries(BALLS.map(([id]) => [`--g-${id}`, `url(#${u}-${id})`])))}>
      <defs>
        {BALLS.map(([id, light, dark]) => (
          <radialGradient key={id} id={`${u}-${id}`} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></radialGradient>
        ))}
        <linearGradient id={`${u}-slab`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2f0" /><stop offset="1" stopColor="#c3cfca" /></linearGradient>
        <linearGradient id={`${u}-film`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9eef3" /><stop offset="1" stopColor="#8fbccb" /></linearGradient>
      </defs>
      {/* a slab seen slightly from above */}
      <path d="M38 244h524l28 24H10z" fill="#f7f9f8" />
      <rect x="10" y="268" width="580" height="30" rx="6" fill={`url(#${u}-slab)`} />
      <path className="film" fill={`url(#${u}-film)`} d="M10 268q18-22 60-24t90-3 90 5 90-6 90 4 90-3q50 3 70 27z" />
      {[60, 150, 300, 440, 540].map((x, i) => <path key={x} className="drop" style={vars({ '--d': `${i * 0.1}s` })} d={`M${x} 40q14 20 14 28a14 14 0 0 1-28 0q0-8 14-28z`} />)}
      {RESIDUES.map(([kind, x]) => (
        <g key={kind} transform={`translate(${x} 250)`}>
          <g className={`res ${kind}`}>
            <g className="whole"><Shape kind={kind} /></g>
            {BITS.map(([dx, dy], i) => (
              <g key={i} className="bit" style={vars({ '--x': `${dx}px`, '--y': `${dy}px` })}>
                {kind !== 'soil' && <><circle className="micelle" r="13" /><circle className="core" r="6" /></>}
              </g>
            ))}
            {[-34, -12, 12, 34].map((dx, i) => (
              <g key={dx} className={`surfactant${i % 2 ? ' bio' : ''}`} style={vars({ '--x': `${dx}px`, '--i': `${i}` })}>
                <path d="M0 0v18" /><circle r={i % 2 ? 7 : 5.5} />
              </g>
            ))}
            {kind !== 'soil' && <path className="enzyme" d="M0 0l15-9a17 17 0 1 0 0 18z" />}
          </g>
        </g>
      ))}
      <g className="rinse">{[64, 90, 118].map((y, i) => <path key={y} style={vars({ '--d': `${i * 0.25}s` })} d={`M-80 ${y + 80}q40-14 80 0t80 0`} />)}</g>
    </svg>
  );
}

const Legend = () => (
  <ul className="sci-legend">
    <li><i className="k-surf" />Surfactant</li>
    <li><i className="k-rham" />Rhamnolipid type</li>
    <li><i className="k-lipo" />Lipopeptide type</li>
    <li><i className="k-enz" />Enzymes, each with its own residue</li>
    <li><i className="k-res" />Oil and residues</li>
    <li className="note">Illustration, not to scale</li>
  </ul>
);

export default function Science() {
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(1);
  const progress = useRef(0);
  // the drawings take over only if the browser cannot run the 3D scene
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 440px)');
    const set = () => setPinned(query.matches);
    set();
    query.addEventListener('change', set);
    return () => query.removeEventListener('change', set);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    gsap.registerPlugin(ScrollTrigger);
    const show = (self: ScrollTrigger) => {
      progress.current = self.progress * LAST;
      setStep(1 + Math.floor(Math.min(self.progress, 0.999) * LAST));
    };
    const trigger = ScrollTrigger.create({ trigger: track.current!, start: 'top 81px', end: 'bottom bottom', onUpdate: show, onRefresh: show });
    show(trigger);
    return () => trigger.kill();
  }, [pinned]);

  const head = (
    <>
      <h2>The Science Inside Every Clean</h2>
      <p className="sci-lead">Surfactants improve spreading and wetting, biosurfactants contribute to surface-active and emulsification functions, and enzymes target susceptible organic residues, so that residues are loosened, emulsified and dispersed for removal.</p>
    </>
  );
  const text = (i: number) => (
    <>
      <small>Stage 0{i + 1} of 0{LAST}</small>
      <h3>{STEPS[i][0]}</h3>
      <p>{STEPS[i][1]}</p>
    </>
  );

  return (
    <section className="sci">
      {pinned ? (
        <div className="sci-track" ref={track}>
          <div className="sci-pin">
            <div className="wrap sci-grid">
              <div>
                {head}
                <div className="sci-steps">
                  {STEPS.map((s, i) => <div key={s[0]} className={step === i + 1 ? 'on' : ''}>{text(i)}</div>)}
                </div>
                <div className="sci-dots" aria-hidden="true">{STEPS.map((s, i) => <i key={s[0]} className={i < step ? 'on' : ''} />)}</div>
              </div>
              <div>
                {flat ? <Scene step={step} /> : <Film progress={progress} label={`Stage ${step}: ${STEPS[step - 1][2]}`} onFail={() => setFlat(true)} />}
                <Legend />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="wrap band">
          <div className="band-head prose">{head}</div>
          <Stills labels={STEPS.map((s) => s[2])} drawing={(i) => <Scene step={i + 1} />} text={text} />
          <Legend />
        </div>
      )}
      <ul className="wrap sci-outcomes">
        {['Uniform Coverage', 'Effective Residue Removal', 'Improved Cleanliness', 'Safe & Eco-Friendly Formulation'].map((t) => <li key={t}>{t}</li>)}
      </ul>
    </section>
  );
}
