'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';

/**
 * Before and after, one over the other. The photo opens on "before" and the divide travels across
 * as the page scrolls; dragging it (or the arrow keys) takes over from the scroll.
 */
export default function Compare({ id, label }: { id: string; label: string }) {
  const [at, setAt] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const held = useRef(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: box.current,
      start: 'top 55%',
      end: 'top 12%',
      onUpdate: (self) => { if (!held.current) setAt(Math.round(100 - self.progress * 100)); },
      onRefresh: (self) => { if (!held.current) setAt(Math.round(100 - self.progress * 100)); },
    });
    return () => trigger.kill();
  }, []);

  return (
    <figure className="compare">
      <div ref={box} style={{ ['--at' as string]: `${at}%` }}>
        <img src={`/images/ppt/${id}-after.webp`} alt={`${label}: cloth after cleaning`} width="640" height="640" loading="lazy" />
        <img className="before" src={`/images/ppt/${id}-before.webp`} alt={`${label}: stained cloth before cleaning`} width="640" height="640" loading="lazy" />
        <span className="tag">Before</span>
        <span className="tag end">After</span>
        <span className="divide" aria-hidden="true" />
        <input type="range" min="0" max="100" value={at} onChange={(e) => { held.current = true; setAt(Number(e.target.value)); }} aria-label={`${label}: how much of the before photo is shown`} />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
