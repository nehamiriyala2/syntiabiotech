'use client';

import gsap from 'gsap';
import { useMotion } from '@/lib/motion';

// Only steps the company's own text supports. TODO: client to confirm the order.
const STEPS = [
  ['Renewable materials', 'Bioconversion starts from readily renewable materials.'],
  ['Bacillus', 'We work with high-performing Bacillus species.'],
  ['Fermentation', 'Fermentation produces high-quality microbial products at scale.'],
  ['Formulation', 'Tailored formulations address specific requirements.'],
  ['Testing', 'Testing protocols check consistent performance and safety.'],
  ['Application', 'Agriculture, aquaculture, animal nutrition and industry.'],
];

export default function Process() {
  const ref = useMotion<HTMLOListElement>((el) => {
    const trigger = { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: true };
    gsap.fromTo(el.querySelector('[data-line]'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: trigger });
    el.querySelectorAll('[data-step]').forEach((step) => {
      gsap.fromTo(step, { opacity: 0.65, x: 24 }, { opacity: 1, x: 0, scrollTrigger: { trigger: step, start: 'top 75%', end: 'top 58%', scrub: true } });
    });
  });
  return (
    <ol ref={ref} className="relative mt-14 space-y-14 pl-12">
      <li aria-hidden data-line className="absolute bottom-2 left-[0.7rem] top-2 !mt-0 w-0.5 origin-top bg-gold" />
      {STEPS.map(([title, text]) => (
        <li key={title} data-step className="relative">
          <span aria-hidden className="absolute -left-12 top-1 h-6 w-6 rounded-full border-4 border-wine bg-red ring-1 ring-gold" />
          <h3 className="font-display text-xl md:text-2xl">{title}</h3>
          <p className="mt-2 max-w-[30rem] leading-relaxed text-warm/80">{text}</p>
        </li>
      ))}
    </ol>
  );
}
