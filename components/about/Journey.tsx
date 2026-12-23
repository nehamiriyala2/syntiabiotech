'use client';

import { useEffect, useRef, useState } from 'react';

export type Stage = { title: string; text: string; photos: [src: string, alt: string][] };

const Photos = ({ photos }: { photos: Stage['photos'] }) => (
  <span className="ab-shot" data-count={photos.length}>
    {photos.map(([src, alt]) => <img key={src} src={`/images/${src}.webp`} alt={alt} loading="lazy" />)}
  </span>
);

/**
 * Six stages told sideways: the panel stays pinned while scrolling moves along the timeline.
 * Narrow or short screens get the same stages stacked.
 */
export default function Journey({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const last = stages.length - 1;

  useEffect(() => {
    const el = track.current!;
    let frame = 0;
    const update = () => {
      frame = 0;
      const pin = el.firstElementChild as HTMLElement;
      const range = el.offsetHeight - pin.offsetHeight;
      if (range <= 0) return;
      // 0 when the panel first pins, 1 when it lets go
      const p = Math.min(1, Math.max(0, (parseFloat(getComputedStyle(pin).top) - el.getBoundingClientRect().top) / range));
      el.style.setProperty('--p', p.toFixed(4));
      setActive(Math.round(p * last));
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
  }, [last]);

  const go = (i: number) => {
    const el = track.current!;
    const pin = el.firstElementChild as HTMLElement;
    const top = el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(pin).top);
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: top + ((el.offsetHeight - pin.offsetHeight) * i) / last, behavior: smooth ? 'smooth' : 'instant' });
  };

  return (
    <>
      <div ref={track} className="ab-track">
        <div className="ab-pin">
          <div className="ab-wrap ab-pin-inner">
            <div className="ab-scene">
              <div className="ab-frame">
                {stages.map((s, i) => (
                  <div key={s.title} className="ab-slide" data-state={i === active ? 'on' : i < active ? 'past' : 'next'} aria-hidden={i !== active}>
                    <Photos photos={s.photos} />
                  </div>
                ))}
                <p className="ab-illus">Illustrative photography</p>
              </div>
              <div className="ab-copy" key={active}>
                <span aria-hidden>0{active + 1}<small> / 0{stages.length}</small></span>
                <h3>{stages[active].title}</h3>
                <p>{stages[active].text}</p>
              </div>
            </div>

            <nav aria-label="Stages" className="ab-rail">
              <span aria-hidden className="ab-rail-line" />
              <ol>
                {stages.map((s, i) => (
                  <li key={s.title}>
                    <button type="button" onClick={() => go(i)} aria-current={i === active ? 'step' : undefined} data-done={i < active || undefined}>
                      <i aria-hidden>{i + 1}</i>
                      <img src={`/images/${s.photos[0][0]}.webp`} alt="" loading="lazy" />
                      <span>{s.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <ol className="ab-wrap ab-stack">
        {stages.map((s, i) => (
          <li key={s.title} data-reveal="up">
            <span aria-hidden>0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Photos photos={s.photos} />
          </li>
        ))}
      </ol>
      <p className="ab-wrap ab-stack-note">Illustrative photography</p>
    </>
  );
}
