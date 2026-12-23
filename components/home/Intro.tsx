'use client';

import Link from 'next/link';
import gsap from 'gsap';
import { useMotion } from '@/lib/motion';

const LEAD = 'We harness the power of nature to create effective, safe, and sustainable solutions for agriculture and industry.';

/** Animation idea: the sentence inks itself in, word by word, as you read. */
export default function Intro() {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.fromTo(el.querySelectorAll('[data-word]'), { opacity: 0.55 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 70%', end: 'center 45%', scrub: true },
    });
  });
  return (
    <section ref={ref} className="bg-warm px-5 py-20 text-ink md:px-12 md:py-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-sm uppercase tracking-[0.18em] text-crimson">Synthia Biotech</h2>
        <p className="mt-8 font-display text-[clamp(1.6rem,4vw,3.25rem)] leading-[1.3]">
          {LEAD.split(' ').map((w, i) => <span key={i} data-word>{w} </span>)}
        </p>
        <p className="mt-10 max-w-[40rem] text-lg leading-relaxed text-ink/80">
          Synthia Biotech Private Limited develops sustainable, high-performance microbial and bio-based solutions:
          probiotics, biopesticides, biofertilizers and feed supplements.
        </p>
        <Link href="/about/" className="mt-8 inline-block border-b-2 border-gold py-2 font-semibold hover:text-crimson">
          About the company →
        </Link>
      </div>
    </section>
  );
}
