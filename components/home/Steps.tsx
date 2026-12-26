'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

  const scroll = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const el = track.current;
    const pin = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !pin) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    // nothing is pinned on very short screens (see how.css), so scrolling drives nothing there
    media.add({ all: 'all', pinned: '(min-height: 521px)', calm: '(prefers-reduced-motion: reduce)' }, ({ conditions }) => {
      if (!conditions?.pinned) return;
      const story = { p: 0 };
      const tween = gsap.to(story, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: () => `top ${parseFloat(getComputedStyle(pin).top) || 0}px`,
          end: () => `+=${el.offsetHeight - pin.offsetHeight}`,
          scrub: conditions.calm ? true : 0.6,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          el.style.setProperty('--p', story.p.toFixed(4));
          setStep(Math.min(STAGES.length - 1, Math.floor(story.p * STAGES.length)));
        },
      });
      scroll.current = tween.scrollTrigger ?? null;
      return () => { scroll.current = null; };
    });
    return () => media.revert();
  }, []);

  const go = (i: number) => {
    const s = scroll.current;
    if (!s) return setStep(i);
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: s.start + ((s.end - s.start) * (i + 0.5)) / STAGES.length, behavior: smooth ? 'smooth' : 'instant' });
  };

  const skip = () => document.querySelector('.hm-strains')?.scrollIntoView({ behavior: 'instant' });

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
            <button type="button" className="bw-skip" onClick={skip}>Skip animation</button>
            <p className="bw-note">Simplified illustration, not to scale</p>
          </div>
        </div>
      </div>
    </div>
  );
}
