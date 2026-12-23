'use client';

import gsap from 'gsap';
import { STRENGTHS } from '@/content/site';
import { useMotion } from '@/lib/motion';

/** Animation idea: a gold ring draws itself around each number. */
export default function Strengths() {
  const ref = useMotion<HTMLElement>((el) => {
    el.querySelectorAll<SVGCircleElement>('[data-draw]').forEach((c) => {
      gsap.fromTo(c, { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { trigger: c.closest('li'), start: 'top 85%', end: 'top 45%', scrub: true },
      });
    });
  });
  return (
    <section ref={ref} className="bg-warm px-5 py-12 text-ink md:px-12 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-[18ch] font-display text-3xl md:text-5xl">Why choose Synthia Biotech</h2>
        <ol className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {STRENGTHS.map((s, i) => (
            <li key={s.title} className="flex gap-6">
              <svg viewBox="0 0 80 80" className="h-20 w-20 shrink-0" aria-hidden>
                <circle data-draw cx="40" cy="40" r="37" pathLength={1} strokeDasharray={1} fill="none" stroke="#B8912F" strokeWidth="3" transform="rotate(-90 40 40)" />
                <text x="40" y="47" textAnchor="middle" fontSize="20" fill="#B3161D" className="font-display">{i + 1}</text>
              </svg>
              <div>
                <h3 className="font-display text-xl">{s.title}</h3>
                <p className="mt-3 max-w-[26rem] leading-relaxed text-ink/80">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
