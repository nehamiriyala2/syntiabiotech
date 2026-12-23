import type { Metadata } from 'next';
import Link from 'next/link';
import StrainStory from '@/components/rd/StrainStory';

const title = 'R&D | Synthia Biotech';
const description = 'Research on Bacillus subtilis, B. licheniformis, B. coagulans and B. amyloliquefaciens at Synthia Biotech.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/hero/og.jpg'] } };

export default function Research() {
  return (
    <main className="bg-wine text-warm">
      <section className="px-5 pb-16 pt-40 md:px-12 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.18em] text-gold-light">R&D and innovation</p>
          <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.12]">Research is the backbone of what we make</h1>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-warm/85 md:grid-cols-2 md:gap-16">
            <p>With a focus on microbial technologies, fermentation sciences and functional ingredient development, we push to create safe, effective and sustainable products for real-world impact.</p>
            <p>By integrating modern biotechnology with practical applications, we develop feed additives, eco-friendly agricultural inputs and industrial biotechnologies.</p>
          </div>
        </div>
      </section>
      <section className="px-5 md:px-12"><StrainStory /></section>
      <section className="px-5 py-24 text-center">
        <p className="mx-auto max-w-[28ch] font-display text-2xl leading-snug">Have a problem a Bacillus strain might solve?</p>
        <Link href="/contact/" className="mt-8 inline-block rounded-full bg-crimson px-8 py-4 font-semibold hover:bg-red">Talk to us</Link>
      </section>
    </main>
  );
}
