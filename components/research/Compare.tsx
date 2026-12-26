'use client';

import { useState } from 'react';

/** Before and after, one over the other; drag (or use the arrow keys) to move the divide. */
export default function Compare({ id, label }: { id: string; label: string }) {
  const [at, setAt] = useState(50);
  return (
    <figure className="compare" data-gsap>
      <div style={{ ['--at' as string]: `${at}%` }}>
        <img src={`/images/ppt/${id}-after.webp`} alt={`${label}: cloth after cleaning`} width="640" height="640" loading="lazy" />
        <img className="before" src={`/images/ppt/${id}-before.webp`} alt={`${label}: stained cloth before cleaning`} width="640" height="640" loading="lazy" />
        <span className="tag">Before</span>
        <span className="tag end">After</span>
        <span className="divide" aria-hidden="true" />
        <input type="range" min="0" max="100" value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label={`${label}: how much of the before photo is shown`} />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
