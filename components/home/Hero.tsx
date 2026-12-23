'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Cell from './Cell';

// Phones get a portrait cut. Visitors who ask for reduced motion match no source, so
// nothing downloads and the still poster stays.
const MOTION = '(prefers-reduced-motion: no-preference)';
const SOURCES = [
  { file: 'mobile.webm', type: 'video/webm', media: `${MOTION} and (max-width: 767px)` },
  { file: 'mobile.mp4', type: 'video/mp4', media: `${MOTION} and (max-width: 767px)` },
  { file: 'desktop.webm', type: 'video/webm', media: `${MOTION} and (min-width: 768px)` },
  { file: 'desktop.mp4', type: 'video/mp4', media: `${MOTION} and (min-width: 768px)` },
];

const PHRASES = ['a Sustainable Future', 'Agriculture', 'Aquaculture', 'Animal Nutrition', 'Wastewater Treatment', 'the Food Industry'];

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    const v = video.current;
    if (!v || !matchMedia(MOTION).matches) return;
    v.muted = true; // React does not always set this before autoplay is judged
    setPlaying(!v.paused);
    v.play().catch(() => {}); // blocked autoplay leaves the poster and the play button
  }, []);

  // the phrase changes only while the video runs, so one button pauses both
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), 2800);
    return () => clearInterval(t);
  }, [playing]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="hm-hero" aria-labelledby="hero-title">
      <div className="hm-media" aria-hidden>
        <picture>
          <source media="(max-width: 767px)" srcSet="/video/hero-poster-mobile.webp" />
          <img src="/video/hero-poster.webp" alt="" fetchPriority="high" />
        </picture>
        <video ref={video} autoPlay muted loop playsInline preload="auto" tabIndex={-1}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          {SOURCES.map((s) => <source key={s.file} src={`/video/hero-${s.file}`} type={s.type} media={s.media} />)}
        </video>
      </div>

      <svg className="hm-microbes" viewBox="0 0 520 620" data-paused={!playing || undefined} aria-hidden>
        {[
          [300, 120, -28, 1.35, 'central'], [150, 300, 18, 0.9], [370, 360, 52, 1.6, 'end'], [210, 520, -12, 1.1], [440, 540, 30, 0.7],
        ].map(([x, y, a, s, spore], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
            <g className="hm-swim" style={{ animationDelay: `${i * -2.3}s` }}><Cell spore={spore as 'central' | 'end' | undefined} /></g>
          </g>
        ))}
      </svg>

      <div className="hm-wrap">
        <div className="hm-hero-copy">
          <h1 id="hero-title">
            <span className="sr-only">Bacillus-Based Biotechnology for a Sustainable Future</span>
            <span aria-hidden className="hm-line"><span>Bacillus-Based</span></span>
            <span aria-hidden className="hm-line"><span>Biotechnology for</span></span>
            <span aria-hidden className="hm-line hm-rotor"><span key={phrase}>{PHRASES[phrase]}</span></span>
          </h1>
          <p>Harnessing the power of microbial innovation to develop cutting-edge solutions for agriculture, aquaculture, animal nutrition, wastewater treatment and food industry.</p>
          <div className="hm-btns">
            <Link href="/products/" className="btn hm-btn-orange">Explore Products</Link>
            <Link href="/contact/" className="btn hm-btn-line">Talk to Us</Link>
          </div>
        </div>
      </div>

      <p className="hm-hero-note">Footage and cell drawings are illustrative</p>
      <button type="button" className="hm-pause" onClick={toggle} aria-label={playing ? 'Pause background motion' : 'Play background motion'}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
          <path d={playing ? 'M7 5h3.5v14H7zM13.500 5H17v14h-3.500z' : 'M8 5l11 7-11 7z'} />
        </svg>
      </button>
    </section>
  );
}
