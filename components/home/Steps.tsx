'use client';

import { useEffect, useRef, useState } from 'react';
import { Defs, SCENES } from './Scenes';
import './how.css';

// "How Bacillus works": one research area told in four stages.
const STAGES = [
  { short: 'Oil film', title: 'Where Oil Meets Water', text: 'Oil forms a persistent film on the water surface, limiting natural dispersion.',
    insight: 'Oil and water do not mix on their own: they settle into separate layers.' },
  { short: 'Bacillus at work', title: 'Nature’s Microbial Response', text: 'Selected Bacillus strains produce biosurfactants that interact with oil and water.',
    insight: 'Surfactin, made by strains of Bacillus subtilis, is a well-studied lipopeptide biosurfactant.' },
  { short: 'At the interface', title: 'Molecules Change the Interaction', text: 'Biosurfactants reduce surface and interfacial tension, helping oil disperse into smaller droplets.',
    insight: 'One end of each molecule favours water, the other oil. Micelles form only above the critical micelle concentration (CMC).' },
  { short: 'Dispersion', title: 'From Oil Film to Dispersed Droplets', text: 'The oil becomes dispersed into smaller droplets, increasing the available interfacial area.',
    insight: 'How far the oil disperses depends on the oil, the strain and the conditions.' },
];

/**
 * The drawing and its text stay pinned (CSS sticky) while the page scrolls past; scroll position picks the stage.
 * Scrolling is never intercepted. On very short screens nothing pins and the buttons pick the stage.
 */
export default function Steps() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  // how far the pinned panel has travelled through its track
  const measure = () => {
    const el = track.current;
    // the page can be left (or reloaded by the dev server) with a scroll update still queued
    const pin = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !pin) return null;
    const style = getComputedStyle(pin);
    const range = style.position === 'sticky' ? el.offsetHeight - pin.offsetHeight : 0;
    const start = el.getBoundingClientRect().top - (parseFloat(style.top) || 0);
    return { el, range, start };
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = measure();
      if (!m || m.range <= 0) return;
      const { el, range, start } = m;
      const p = Math.min(1, Math.max(0, -start / range));
      el.style.setProperty('--p', p.toFixed(4));
      setStep(Math.min(STAGES.length - 1, Math.floor(p * STAGES.length)));
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);

  const go = (i: number) => {
    const m = measure();
    if (!m || m.range <= 0) return setStep(i);
    const { range, start } = m;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: scrollY + start + (range * (i + 0.5)) / STAGES.length, behavior: smooth ? 'smooth' : 'instant' });
  };

  return (
    <div className="hm-wrap bw" data-paused={paused || undefined}>
      <Defs />
      <div className="bw-track" ref={track}>
        <div className="bw-pin">
          <div className="bw-view">
            {SCENES.map((Scene, i) => (
              <svg key={i} className="bw-scene" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img"
                aria-label={`Illustration, stage ${i + 1}: ${STAGES[i].title}`} aria-hidden={i !== step} data-on={i === step || undefined}>
                <Scene />
              </svg>
            ))}
            <button type="button" className="bw-pause icon-btn" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play illustration motion' : 'Pause illustration motion'}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                <path d={paused ? 'M8 5l11 7-11 7z' : 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z'} />
              </svg>
            </button>
          </div>

          <div className="bw-side">
            <ol className="bw-stories">
              {STAGES.map((s, i) => (
                <li key={s.title} data-on={i === step || undefined} data-past={i < step || undefined}>
                  <span className="bw-no" aria-hidden>0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className="bw-insight"><b>Scientific insight</b>{s.insight}</p>
                </li>
              ))}
            </ol>
            <div className="bw-progress">
              {STAGES.map((s, i) => (
                <button key={s.title} type="button" onClick={() => go(i)} data-done={i <= step || undefined} aria-current={i === step ? 'step' : undefined}>
                  0{i + 1}<span>{s.short}</span>
                </button>
              ))}
            </div>
            <p className="bw-note">Simplified illustration, not to scale</p>
          </div>
        </div>
      </div>
    </div>
  );
}
