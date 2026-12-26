'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

const SURFACTANTS = Array.from({ length: 22 }, (_, i) => (i / 22) * 360);

/**
 * How a biosurfactant meets oil: the molecules drift in, turn their tails into the droplet and close
 * around it, and the droplet breaks into smaller ones held in water. Scrubbed by the scroll.
 */
export default function Micelle() {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(root);
      const line = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'center 38%', scrub: 0.4 } });
      line.from(q('.sur'), { x: (i) => Math.cos(i * 2.4) * 210, y: (i) => Math.sin(i * 2.4) * 210, rotation: (i) => (i % 2 ? 140 : -140), opacity: 0, svgOrigin: '200 200', stagger: 0.03, duration: 1 })
        .to(q('.big'), { scale: 0, opacity: 0, svgOrigin: '200 200', duration: 0.5 }, '+=0.25')
        .to(q('.sur'), { opacity: 0, scale: 0.5, svgOrigin: '200 200', duration: 0.4 }, '<')
        .fromTo(q('.small'), { scale: 0, x: 0, y: 0, opacity: 0, svgOrigin: '200 200' }, { opacity: 1, scale: 1, x: (i) => [-105, 108, -12][i], y: (i) => [-70, -34, 112][i], duration: 0.8 }, '<0.1')
        .fromTo(q('.c1'), { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0.9)
        .fromTo(q('.c2'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1)
        .to(q('.c2'), { opacity: 0, duration: 0.2 }, 1.9)
        .fromTo(q('.c3'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 2);
    });
    return () => mm.revert();
  }, []);

  return (
    <svg ref={root} className="micelle-art" viewBox="0 0 400 440" role="img" aria-label="Surfactant molecules surround an oil droplet and divide it into smaller droplets held in water">
      <circle className="big" cx="200" cy="200" r="86" />
      {SURFACTANTS.map((a) => (
        <g key={a} transform={`rotate(${a} 200 200)`}>
          <g className="sur"><path d="M200 112q9 -14 0 -26t0 -22" transform="translate(0 4)" /><circle cx="200" cy="62" r="10" /></g>
        </g>
      ))}
      {[0, 1, 2].map((n) => (
        <g key={n} className="small">
          <circle className="oil" cx="200" cy="200" r="30" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30} 200 200)`}><path d="M200 172v-17" /><circle cx="200" cy="152" r="5.5" /></g>
          ))}
        </g>
      ))}
      <g className="micelle-captions" textAnchor="middle">
        <text className="c1" x="200" y="428">An oil droplet in water</text>
        <text className="c2" x="200" y="428" opacity="0">Molecules gather, tails into the oil</text>
        <text className="c3" x="200" y="428" opacity="0">Smaller droplets, dispersed for rinsing</text>
      </g>
    </svg>
  );
}
