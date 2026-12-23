'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

const Words = ({ text }: { text: string }) =>
  text.split(' ').map((w, i) => (
    <span key={i}>
      <span className="ab-word" style={{ '--i': i } as CSSProperties}>{w}</span>{' '}
    </span>
  ));

/**
 * The photo stays pinned while the paragraphs arrive one at a time beside it.
 * Text is only hidden once this script runs, so without it (or with reduced motion) everything just shows.
 */
export default function Story({ lead, paragraphs }: { lead: string; paragraphs: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = [...el.querySelectorAll<HTMLElement>('[data-step]')];
    const list = el.querySelector<HTMLElement>('.ab-story-list')!;

    let frame = 0;
    const update = () => {
      frame = 0;
      // the gold line beside the paragraphs fills as they are read
      const box = list.getBoundingClientRect();
      list.style.setProperty('--p', String(Math.min(1, Math.max(0, (innerHeight * 0.6 - box.top) / box.height))));
      for (const item of items) if (item.getBoundingClientRect().top < innerHeight * 0.8) item.dataset.on = '';
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };

    el.dataset.ready = '';
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);

  return (
    <div ref={root} className="ab-wrap ab-story-grid">
      <h2 id="ab-story-title" className="ab-display" data-step><Words text="Our story" /></h2>
      <p className="ab-lead" data-step><Words text={lead} /></p>
      <figure className="ab-story-photo" data-reveal="mask">
        <img src="/images/about-story.webp" alt="A scientist looking through a microscope" loading="lazy" />
      </figure>
      <ol className="ab-story-list">
        {paragraphs.map((p, i) => (
          <li key={i} data-step>
            <span className="ab-rule" aria-hidden />
            <span className="ab-story-no" aria-hidden>0{i + 1}</span>
            <p><Words text={p} /></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
