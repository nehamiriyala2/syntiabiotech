'use client';

import Link from 'next/link';
import gsap from 'gsap';
import { STRAINS } from '@/content/site';
import { useMotion } from '@/lib/motion';

/** Animation idea: the strain names slide past each other in opposite directions. */
export default function StrainTeaser() {
  const ref = useMotion<HTMLElement>((el) => {
    el.querySelectorAll('[data-row]').forEach((row, i) => {
      gsap.fromTo(row, { xPercent: i % 2 ? -14 : 14 }, {
        xPercent: i % 2 ? 4 : -4, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  });
  return (
    <section ref={ref} className="overflow-hidden bg-wine py-20 text-warm md:py-28">
      <div className="px-5 md:px-12">
        <h2 className="mx-auto max-w-6xl text-sm uppercase tracking-[0.18em] text-gold-light">R&D and innovation</h2>
      </div>
      <ul className="my-10 space-y-2">
        {STRAINS.map((s, i) => (
          <li key={s.name} data-row className={`whitespace-nowrap text-center font-display text-[clamp(1.5rem,6vw,5rem)] italic leading-tight ${i % 2 ? 'text-red' : 'text-warm'}`}>
            {s.name}
          </li>
        ))}
      </ul>
      <div className="px-5 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <p className="max-w-[34rem] text-lg leading-relaxed text-warm/85">
            Our research programs focus on developing improved Bacillus strains and formulations for diverse applications.
          </p>
          <Link href="/r-and-d/" className="rounded-full border border-gold px-7 py-3 hover:border-gold-light hover:text-gold-light">Explore R&D</Link>
        </div>
      </div>
    </section>
  );
}
