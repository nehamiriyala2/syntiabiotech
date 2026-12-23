'use client';

import Link from 'next/link';
import { useEffect, useState, type CSSProperties } from 'react';
import Micelle from './Micelle';

const PHRASES = ['a Sustainable Future', 'Agriculture', 'Aquaculture', 'Animal Nutrition', 'Wastewater Treatment', 'the Food Industry'];

const Word = ({ i, children }: { i: number; children: string }) => (
  <span className="hm-word"><span style={{ '--i': i } as CSSProperties}>{children}</span></span>
);

export default function Hero() {
  const [paused, setPaused] = useState(false);
  const [phrase, setPhrase] = useState(0);

  // the phrase changes only while the motion runs, so one button pauses both
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), 2800);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="hm-hero" aria-labelledby="hero-title" data-paused={paused || undefined}>
      {/* decoration: gold dust drifting up; spread by simple arithmetic so server and browser agree */}
      <div className="hm-particles" aria-hidden>
        {Array.from({ length: 28 }, (_, i) => (
          <i key={i} style={{ '--x': `${(i * 37 + 5) % 100}%`, '--y': `${(i * 53 + 11) % 100}%`, '--s': `${3 + (i % 4)}px`, '--t': `${9 + (i % 7)}s`, '--d': `${-((i * 17) % 13)}s` } as CSSProperties} />
        ))}
      </div>
      <div className="hm-wrap hm-hero-grid">
        <div className="hm-hero-copy">
          <h1 id="hero-title">
            <span className="sr-only">Bacillus-Based Biotechnology for a Sustainable Future</span>
            <span aria-hidden>
              <Word i={0}>Bacillus-Based</Word> <Word i={1}>Biotechnology</Word> <Word i={2}>for</Word>
              <span className="hm-rotor"><span key={phrase}>{PHRASES[phrase]}</span></span>
            </span>
          </h1>
          <p>Harnessing the power of microbial innovation to develop cutting-edge solutions for agriculture, aquaculture, animal nutrition, wastewater treatment and food industry.</p>
          <div className="hm-btns">
            <Link href="/products/" className="btn">Explore Products</Link>
            <Link href="/contact/" className="btn btn-alt">Talk to Us</Link>
          </div>
        </div>
        <div className="hm-visual">
          <Micelle />
        </div>
      </div>

      <button type="button" className="hm-pause icon-btn" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play background motion' : 'Pause background motion'}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
          <path d={paused ? 'M8 5l11 7-11 7z' : 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z'} />
        </svg>
      </button>
    </section>
  );
}
