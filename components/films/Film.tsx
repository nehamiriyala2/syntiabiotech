'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import type { FilmStage } from './films';
import './films.css';

const SECONDS = 2.5; // of film for each stage, as built by scripts/films.py
const FRAME = 1 / 24;

/**
 * A product's film, moved by the scroll: it holds still when the visitor stops and runs backwards
 * when they scroll up. The still of the current stage sits underneath, and is all that is shown
 * with reduced motion, with data saving, or if the video cannot be loaded.
 * In a "story" every stage's words sit beside the film; in a catalogue row only its title.
 */
export default function Film({ slug, name, stages, story }: { slug: string; name: string; stages: FilmStage[]; story?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fill = useRef<HTMLElement>(null);
  const jump = useRef<(k: number) => void>(() => {});
  const [stage, setStage] = useState(0);
  const [ready, setReady] = useState(false);
  const count = stages.length;

  useEffect(() => {
    const el = root.current!;
    const v = video.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (still || saving) {
      jump.current = setStage;
      // with no film to scrub, a story has no reason to stay pinned
      el.closest('.story')?.classList.add('film-still');
    }
    gsap.registerPlugin(ScrollTrigger);
    const length = count * SECONDS - FRAME;
    let target = 0;
    let goal = 0; // where the scroll is; the film glides there
    let url = '';
    let abort: AbortController | null = null;

    // one seek at a time: a new one is asked for only when the last has drawn
    const seek = () => {
      if (v.readyState && !v.seeking && Math.abs(v.currentTime - target) > FRAME / 2) v.currentTime = target;
    };
    const draw = (t: number) => {
      target = t;
      if (fill.current) fill.current.style.transform = `scaleX(${t / length})`;
      setStage(Math.min(count - 1, Math.floor(t / SECONDS)));
      seek();
    };
    const show = (p: number) => { goal = p * length; };
    // the film eases after the scroll, so it keeps moving between one wheel notch and the next
    const glide = (_: number, ms: number) => {
      const gap = goal - target;
      if (gap) draw(Math.abs(gap) < FRAME / 2 ? goal : target + gap * (1 - Math.exp(-ms / 220)));
    };

    const meta = () => {
      // iOS draws no frame after a seek until the video has been started once
      v.play().then(() => v.pause()).catch(() => {});
      seek();
    };
    const drawn = () => { setReady(true); seek(); };
    v.addEventListener('loadedmetadata', meta);
    v.addEventListener('loadeddata', drawn);
    v.addEventListener('seeked', seek);

    // the whole file is fetched first, so that any moment of it can be reached at once
    const load = async () => {
      if (url || abort) return;
      abort = new AbortController();
      try {
        const small = !story || matchMedia('(max-width: 800px)').matches;
        const res = await fetch(`/video/${slug}${small ? '-m' : ''}.mp4`, { signal: abort.signal });
        if (!res.ok) throw new Error(String(res.status));
        url = URL.createObjectURL(await res.blob());
        v.src = url;
        v.load();
      } catch {
        abort = null; // the stills carry the story; try again next time it comes near
      }
    };
    const release = () => {
      abort?.abort();
      abort = null;
      if (!url) return;
      v.removeAttribute('src');
      v.load();
      URL.revokeObjectURL(url);
      url = '';
      setReady(false);
    };
    const near = new IntersectionObserver(([e]) => (e.isIntersecting ? load() : release()), { rootMargin: '100% 0px' });
    if (!still && !saving) near.observe(el);

    const trigger = still || saving ? null : ScrollTrigger.create({
      trigger: el.closest<HTMLElement>('[data-story]')!,
      start: story ? 'top 81px' : 'top 75%',
      end: story ? 'bottom bottom' : 'bottom 45%',
      onUpdate: (self) => show(self.progress),
      onRefresh: (self) => show(self.progress),
    });
    if (trigger) {
      show(trigger.progress);
      draw(goal); // arriving part-way down starts there, without running through the film
      gsap.ticker.add(glide);
      jump.current = (k) => scrollTo({ top: trigger.start + ((k * SECONDS + SECONDS / 2) / length) * (trigger.end - trigger.start), behavior: 'smooth' });
    }

    return () => {
      trigger?.kill();
      gsap.ticker.remove(glide);
      near.disconnect();
      release();
      v.removeEventListener('loadedmetadata', meta);
      v.removeEventListener('loadeddata', drawn);
      v.removeEventListener('seeked', seek);
    };
  }, [slug, count, story]);

  const current = stages[stage];
  return (
    <div className={`stage film${story ? ' stage-story' : ''}`} ref={root}>
      <div className="stage-frame">
        <img src={`/video/${slug}-${stage + 1}.webp`} alt={`${name}: ${current.title}`} width="960" height="540" loading="lazy" />
        <video ref={video} muted playsInline preload="auto" disablePictureInPicture aria-hidden="true" tabIndex={-1} className={ready ? 'on' : undefined} />
        <span className="film-bar" aria-hidden="true"><i ref={fill} /></span>
      </div>
      <div className="stage-note">
        {story ? (
          <ol className="stage-steps">
            {stages.map((s, i) => (
              <li key={s.title} className={i === stage ? 'on' : ''}>
                <small>Stage {i + 1} of {count}</small>
                <h3>{s.title}</h3>
                <p>{s.note}</p>
                {s.shown && <p className="film-shown">Footage: {s.shown}</p>}
              </li>
            ))}
          </ol>
        ) : (
          <p><b>{stage + 1}/{count}</b> {current.title}{current.shown && <span className="film-shown">Footage: {current.shown}</span>}</p>
        )}
        {story && (
          <div className="film-steps">
            {stages.map((s, i) => (
              <button key={s.title} type="button" aria-label={`Stage ${i + 1}: ${s.title}`} aria-current={i === stage ? 'step' : undefined} className={i <= stage ? 'on' : undefined} onClick={() => jump.current(i)}>{i + 1}</button>
            ))}
          </div>
        )}
        <small className="stage-caveat">Illustrative stock footage, not a test result. People, items and packaging shown are not Synthia Biotech’s.</small>
      </div>
    </div>
  );
}
