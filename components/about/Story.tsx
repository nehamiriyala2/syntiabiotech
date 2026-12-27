'use client';

import { useEffect, useRef, useState } from 'react';

export type StoryStep = { title: string; text?: string; image: string; alt: string };

/**
 * The picture stays pinned while the three steps scroll past; each step brings its own picture.
 * On narrow screens there is no pinning and every step carries its picture with it.
 */
export default function Story({ lead, steps }: { lead: string; steps: StoryStep[] }) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(items.current.indexOf(e.target as HTMLLIElement));
    }, { rootMargin: '-50% 0px -50% 0px' });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    items.current[i]?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'center' });
  };

  return (
    <div className="ab-wrap">
      <header className="ab-story-head" data-reveal="up">
        <h2 id="ab-story-title" className="ab-display">Our story</h2>
        <p>{lead}</p>
      </header>

      <div className="ab-story-grid">
        <div className="ab-stage">
          <div className="ab-stage-view">
            {steps.map((s, i) => (
              <img key={s.image} src={`/images/${s.image}.webp`} alt={s.alt} data-state={i === active ? 'on' : i < active ? 'past' : undefined} />
            ))}
            <p aria-hidden><b key={active}>0{active + 1}</b> / 0{steps.length}</p>
          </div>
          <div className="ab-stage-nav">
            {steps.map((s, i) => (
              <button key={s.title} type="button" onClick={() => go(i)} data-done={i < active || undefined} aria-current={i === active ? 'step' : undefined}>
                <span>0{i + 1}</span>{s.title}
              </button>
            ))}
          </div>
        </div>

        <ol className="ab-story-list">
          {steps.map((s, i) => (
            <li key={s.title} ref={(el) => { items.current[i] = el; }} data-active={i === active || undefined}>
              <div>
                <span className="ab-story-no" aria-hidden>0{i + 1}</span>
                <img className="ab-story-inline" src={`/images/${s.image}.webp`} alt={s.alt} loading="lazy" />
                <h3>{s.title}</h3>
                {s.text && <p>{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
