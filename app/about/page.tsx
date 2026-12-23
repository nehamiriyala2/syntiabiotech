import type { Metadata } from 'next';
import Link from 'next/link';
import Process from '@/components/about/Process';
import Emblem from '@/components/Emblem';
import Seam from '@/components/Seam';

const title = 'About | Synthia Biotech';
const description = 'Synthia Biotech Private Limited produces bio-based products from Bacillus species for agriculture, aquaculture and industry.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/hero/og.jpg'] } };

const label = 'text-sm uppercase tracking-[0.18em] text-crimson';

export default function About() {
  return (
    <main>
      <section className="relative overflow-hidden bg-warm px-5 pb-20 pt-40 text-ink md:px-12 md:pb-32 md:pt-48">
        <Emblem className="pointer-events-none absolute -right-40 top-24 w-[34rem] opacity-[0.12] md:-right-24 md:w-[46rem]" />
        <div className="relative mx-auto max-w-6xl">
          <p className={label}>About Synthia Biotech</p>
          <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.2rem,6.5vw,5.5rem)] leading-[1.08]">Innovating nature, empowering industries</h1>
          <p className="mt-10 max-w-[36rem] text-xl leading-relaxed text-ink/85">Driven by science, powered by nature.</p>
        </div>
      </section>

      <section className="bg-warm px-5 py-16 text-ink md:px-12 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_2fr]">
          <h2 className="font-display text-3xl">Our story</h2>
          <div className="space-y-6 text-lg leading-[1.8] text-ink/85">
            <p>Synthia Biotech Private Limited specializes in manufacturing novel bio-based products and technologies with a unique and competitive cost and performance in agriculture, aquaculture, and animal health and nutrition.</p>
            <p>Our cumulative experience in fermentation engineering and materials science research, operation and manufacturing has catalyzed scientific and industrial research.</p>
            <p>Our key focus is the bioconversion of readily renewable materials into bio-based chemicals to enhance agricultural productivity, improve aquaculture yields, and control diseases in companion animals, poultry, swine and ruminants.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F3EDE2] px-5 py-20 text-ink md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className={label}>Bacillus focus</p>
          <p className="mt-6 max-w-[30ch] font-display text-2xl leading-[1.45] md:text-4xl md:leading-[1.4]">
            Cost-efficient, scalable and ecological production of high-performing, bio-based chemicals from Bacillus species.
          </p>
          <p className="mt-10 max-w-[44rem] text-lg leading-relaxed text-ink/80">
            Growing demand for healthy diets and wellness has prompted us to develop novel probiotic formulations combined with prebiotics, digestive enzymes, biosurfactants, L-lysine and L-methionine rich peptides, and organic acids for the improvement of soil, water, plant and animal health.
          </p>
        </div>
      </section>

      <Seam from="sand" to="wine" />
      <section className="bg-wine px-5 py-12 text-warm md:px-12 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
          <div className="md:sticky md:top-32 md:self-start">
            <h2 className="font-display text-3xl md:text-5xl">From raw material to application</h2>
            <p className="mt-6 max-w-[26rem] text-lg leading-relaxed text-warm/80">Fermentation, production and research work as one line.</p>
          </div>
          <Process />
        </div>
      </section>
      <section className="bg-wine px-5 pb-20 pt-12 text-warm md:px-12">
        <ul className="mx-auto grid max-w-6xl gap-8 border-t border-warm/15 pt-12 md:grid-cols-3">
          {[
            ['Fermentation technology', 'Fermentation to produce high-quality microbial products at scale.'],
            ['Production', 'Manufacturing dedicated to consistent quality and output.'],
            ['R&D focus', 'Continued investment in research to develop innovative microbial solutions.'],
          ].map(([t, d]) => (
            <li key={t}><h3 className="font-display text-lg text-gold-light">{t}</h3><p className="mt-3 leading-relaxed text-warm/80">{d}</p></li>
          ))}
        </ul>
      </section>
      <Seam from="wine" to="warm" />

      <section className="bg-warm px-5 py-16 text-ink md:px-12 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <article className="rounded-3xl border border-gold p-8 md:p-12">
            <h2 className="font-display text-3xl">Our mission</h2>
            <p className="mt-6 text-lg leading-relaxed">To develop and deliver innovative Bacillus-based solutions that enhance agricultural productivity, improve aquaculture yields, and provide sustainable alternatives for industrial processes.</p>
            <p className="mt-4 leading-relaxed text-ink/75">We are committed to research excellence, product efficacy, and environmental stewardship in all our endeavors.</p>
          </article>
          <article className="rounded-3xl bg-crimson p-8 text-warm md:translate-y-10 md:p-12">
            <h2 className="font-display text-3xl">Our vision</h2>
            <p className="mt-6 text-lg leading-relaxed">To be the global leader in microbial technology, recognized for our scientific innovation, product excellence, and measurable impact on sustainable development.</p>
            <p className="mt-4 leading-relaxed text-warm/85">We envision a world where beneficial microorganisms play a central role in addressing global challenges in food security, environmental conservation, and industrial efficiency.</p>
          </article>
        </div>
        <p className="mx-auto mt-24 max-w-6xl"><Link href="/contact/" className="inline-block rounded-full bg-wine px-8 py-4 font-semibold text-warm hover:bg-crimson">Contact us</Link></p>
      </section>
      <Seam from="warm" to="wine" />
    </main>
  );
}
