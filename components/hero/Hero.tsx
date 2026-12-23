'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CAPTIONS, seg, type Store } from './timeline';
import Frames from './Frames';

const Scene = dynamic(() => import('./Scene'), { ssr: false });

const HEADLINE = 'Bacillus-Based Biotechnology for a Sustainable Future';
// Position of the emblem inside synthia-logo.svg (viewBox 60 20 2080 1555).
const EMBLEM = { x: (1101 - 60) / 2080, y: (531 - 20) / 1555, r: 478 / 2080 };

type Mode = 'pending' | 'film' | 'stills';

function pickMode(): { mode: Mode; lite: boolean } {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || nav.connection?.saveData) return { mode: 'stills', lite: true };
  // Phones and weak devices scrub pre-rendered frames; larger screens render live 3D.
  const lite = innerWidth < 900 || (nav.deviceMemory ?? 8) <= 4 || (nav.hardwareConcurrency ?? 8) <= 4
    || !document.createElement('canvas').getContext('webgl2');
  return { mode: 'film', lite };
}

export default function Hero() {
  const [mode, setMode] = useState<Mode>('pending');
  const [lite, setLite] = useState(true);
  const [ready, setReady] = useState(false);
  /** ?still=0.4 renders one frame without UI; used to produce public/hero/*.webp */
  const [still, setStill] = useState<number | null>(null);

  const root = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const skip = useRef<() => void>(() => {});
  const onReady = useCallback(() => setReady(true), []);
  const store = useRef<Store>({ p: 0, emblem: { x: 0, y: 0, r: 150 } }).current;

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('still');
    if (q !== null) {
      store.p = Number(q);
      setStill(Number(q));
      setMode('film');
      setLite(false);
      return;
    }
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      const next = pickMode();
      setMode(next.mode);
      setLite(next.lite);
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [store]);

  useEffect(() => {
    if (mode !== 'film' || !root.current) return;
    const el = root.current;
    const captions = [...el.querySelectorAll<HTMLElement>('[data-caption]')];
    const headline = el.querySelector<HTMLElement>('[data-headline]')!;
    const skipButton = el.querySelector<HTMLElement>('[data-skip]')!;
    const scrim = el.querySelector<HTMLElement>('[data-scrim]')!;
    const hint = el.querySelector<HTMLElement>('[data-hint]')!;
    const marks = [...logo.current!.querySelectorAll<HTMLElement>('img')];

    const paint = () => {
      const p = store.p;
      captions.forEach((c, i) => {
        const { from, to } = CAPTIONS[i];
        const o = (i === 0 ? 1 : seg(p, from, from + 0.025)) * (to > 1 ? 1 : 1 - seg(p, to - 0.025, to));
        c.style.opacity = String(o);
        c.style.transform = `translateY(${(1 - o) * 16}px)`;
      });
      headline.style.opacity = String(1 - seg(p, 0.04, 0.11));
      scrim.style.opacity = String(1 - seg(p, 0.88, 0.95));
      marks[0].style.opacity = String(seg(p, 0.93, 0.965));
      marks[1].style.opacity = String(seg(p, 0.945, 0.985));
      skipButton.style.visibility = hint.style.visibility = p > 0.94 ? 'hidden' : 'visible';
      store.invalidate?.();
    };

    if (still !== null) {
      // Lets the capture script step through the film without reloading.
      (window as unknown as { __film: (p: number) => void }).__film = (p) => {
        store.p = p;
        paint();
      };
    }

    const measure = () => {
      const box = logo.current!.getBoundingClientRect();
      const stage = el.querySelector('[data-stage]')!.getBoundingClientRect();
      store.emblem = {
        x: box.left - stage.left + box.width * EMBLEM.x - stage.width / 2,
        y: box.top - stage.top + box.height * EMBLEM.y - stage.height / 2,
        r: box.width * EMBLEM.r,
      };
      store.invalidate?.();
    };

    measure();
    addEventListener('resize', measure);

    if (still !== null) {
      paint();
      return () => removeEventListener('resize', measure);
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = lite ? null : new Lenis({ lerp: 0.11 });
    const tick = (t: number) => lenis!.raf(t * 1000);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const trigger = ScrollTrigger.create({
      trigger: el.querySelector('[data-stage]'),
      start: 'top top',
      end: () => `+=${innerHeight * 5}`,
      pin: true,
      refreshPriority: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        store.p = self.progress;
        paint();
      },
      onRefresh: (self) => {
        store.p = self.progress;
        measure();
        paint();
      },
    });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    skip.current = () =>
      lenis ? lenis.scrollTo(trigger.end, { immediate: true, force: true }) : window.scrollTo(0, trigger.end);
    paint();

    return () => {
      removeEventListener('resize', measure);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      trigger.kill(true);
    };
  }, [mode, lite, still, store]);

  if (mode === 'stills') return <Stills />;

  return (
    <div ref={root}>
      <section data-stage aria-label="How Bacillus biosurfactants act on oil: an illustration"
        className="relative h-svh w-full overflow-hidden bg-wine text-warm">
        {/* Poster until the 3D scene has drawn. */}
        {still === null && (
          <picture>
            <source media="(max-width: 899px)" srcSet="/hero/seq/000.webp" />
            <img src="/hero/frame-1.webp" alt="" fetchPriority="high"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} />
          </picture>
        )}
        {mode === 'film' && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            {lite ? <Frames store={store} onReady={onReady} /> : <Scene store={store} lite={false} onReady={onReady} />}
          </div>
        )}

        <div data-scrim className={`${still === null || still >= 1 ? '' : 'hidden'} pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(22_9_11/0.75),transparent_32%,transparent_55%,rgb(22_9_11/0.88))]`} />

        {/* Final frame: the SVG logo takes over from the 3D micelle. */}
        <div ref={logo} data-logo className="pointer-events-none absolute left-1/2 top-[45%] aspect-[2080/1555] w-[min(78vw,70svh,620px)] -translate-x-1/2 -translate-y-1/2">
          <img src="/logo/synthia-logo.svg" alt="" className="absolute inset-0 h-full w-full opacity-0 [clip-path:inset(0_0_32%_0)]" />
          <img src="/logo/synthia-logo.svg" alt="Synthia Biotech logo" className="absolute inset-0 h-full w-full opacity-0 [clip-path:inset(68%_0_0_0)]" />
        </div>

        <div className={still === null ? '' : 'hidden'}>
          <div data-headline className="pointer-events-none absolute inset-x-5 top-28 md:inset-x-12 md:top-32">
            <h1 className="max-w-[20ch] font-display text-[clamp(1.6rem,4.2vw,3.5rem)] font-medium leading-[1.12] tracking-tight">
              {HEADLINE}
            </h1>
          </div>

          <ol className="pointer-events-none absolute inset-x-5 bottom-20 md:inset-x-12 md:bottom-16">
            {CAPTIONS.map((c, i) => (
              <li key={c.title} data-caption className={`absolute bottom-0 ${i === CAPTIONS.length - 1 ? 'inset-x-0 text-center' : 'left-0 max-w-[26rem]'} ${i ? 'opacity-0' : ''}`}>
                <h2 className={i === CAPTIONS.length - 1 ? 'sr-only' : 'font-display text-xl md:text-3xl'}>{c.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-warm/85 md:text-lg">{c.text}</p>
              </li>
            ))}
          </ol>

          <p className="absolute bottom-6 left-5 text-[0.65rem] uppercase tracking-[0.08em] text-warm/65 md:bottom-5 md:left-12 md:text-xs md:tracking-[0.18em]">
            Simplified illustration
          </p>
          <button data-skip type="button" onClick={() => skip.current()}
            className="absolute bottom-3 right-3 min-h-11 rounded-full border border-warm/30 bg-wine/60 px-5 text-sm text-warm backdrop-blur transition-colors hover:border-gold-light hover:text-gold-light md:right-10">
            Skip animation
          </button>
          <p data-hint aria-hidden className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.18em] text-gold-light md:block">
            Scroll ↓
          </p>
        </div>
      </section>
    </div>
  );
}

/** Reduced motion and very weak devices: the same story as still frames. */
function Stills() {
  return (
    <section aria-label="How Bacillus biosurfactants act on oil: an illustration" className="bg-wine px-5 pb-16 pt-28 text-warm md:px-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="max-w-[20ch] font-display text-[clamp(1.6rem,4.2vw,3.5rem)] font-medium leading-[1.12]">{HEADLINE}</h1>
        <p className="mt-4 text-xs uppercase tracking-[0.18em] text-warm/65">Simplified illustration</p>
        <ol className="mt-10 grid gap-10 md:grid-cols-2">
          {CAPTIONS.map((c, i) => (
            <li key={c.title}>
              <img src={`/hero/frame-${i + 1}.webp`} alt="" width={1200} height={900} loading={i < 2 ? 'eager' : 'lazy'}
                className="aspect-[4/3] w-full rounded-2xl object-cover" />
              <h2 className="mt-4 font-display text-xl">{c.title}</h2>
              <p className="mt-2 leading-relaxed text-warm/85">{c.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
