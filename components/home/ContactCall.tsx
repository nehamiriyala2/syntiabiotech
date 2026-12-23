'use client';

import Link from 'next/link';
import gsap from 'gsap';
import Emblem from '@/components/Emblem';
import { CONTACT } from '@/content/site';
import { useMotion } from '@/lib/motion';

/** Animation idea: the twelve molecules gather back into the logo. */
export default function ContactCall() {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.fromTo(el.querySelectorAll('[data-molecule]'), { y: -420, opacity: 0, rotation: 60, svgOrigin: '500 500' }, {
      y: 0, opacity: 1, rotation: 0, stagger: 0.04, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 75%', end: 'center 55%', scrub: true },
    });
  });
  return (
    <section ref={ref} className="overflow-hidden bg-warm px-5 py-20 text-ink md:px-12 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Emblem className="mx-auto w-full max-w-sm" />
        <div>
          <h2 className="font-display text-3xl md:text-5xl">Let’s talk about your challenge</h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink/80">
            Get in touch with our team to discuss how our microbial solutions can address your specific needs.
          </p>
          <ul className="mt-8 space-y-2 text-lg">
            <li>{CONTACT.phones.map((p, i) => <span key={p}>{i > 0 && ' | '}<a className="font-semibold hover:text-crimson" href={`tel:+91${p}`}>{p}</a></span>)}</li>
            <li><a className="break-all font-semibold hover:text-crimson" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
          <Link href="/contact/" className="mt-8 inline-block rounded-full bg-crimson px-8 py-4 font-semibold text-warm hover:bg-red">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
