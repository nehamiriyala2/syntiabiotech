import type { Metadata } from 'next';
import Link from 'next/link';
import Visual from '@/components/products/Visual';
import Seam from '@/components/Seam';
import { CATEGORIES } from '@/content/site';

const title = 'Products | Synthia Biotech';
const description = 'Bacillus-based probiotics, biofertilizers and biopesticides, aquaculture enhancers and industrial enzymes.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/hero/og.jpg'] } };

export default function Products() {
  return (
    <main className="bg-warm text-ink">
      <section className="px-5 pb-10 pt-40 md:px-12 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-[16ch] font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.12]">Bacillus-based products</h1>
          <p className="mt-8 max-w-[38rem] text-lg leading-relaxed text-ink/80">High-performance microbial solutions developed to address critical challenges in multiple industries.</p>
          <nav aria-label="Product categories" className="mt-10">
            <ul className="flex flex-wrap gap-3">
              {CATEGORIES.map((c) => <li key={c.id}><a href={`#${c.id}`} className="inline-block rounded-full border border-ink/25 px-5 py-2.5 hover:border-crimson hover:text-crimson">{c.name}</a></li>)}
            </ul>
          </nav>
        </div>
      </section>

      {CATEGORIES.map((c, i) => (
        <section key={c.id} id={c.id} className="scroll-mt-24 px-5 py-14 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-2 md:gap-16">
            <div className={`aspect-[4/3] overflow-hidden rounded-3xl md:sticky md:top-32 ${i % 2 ? 'md:order-2' : ''}`}>
              {c.image ? <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover" /> : <Visual id={c.id} />}
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl">{c.name}</h2>
              <p className="mt-5 text-lg leading-relaxed">{c.text}</p>
              <dl className="mt-8">
                {c.uses.map((u) => (
                  <div key={u.title} className="border-t border-ink/15 py-4">
                    <dt className="font-semibold text-crimson">{u.title}</dt>
                    <dd className="mt-1 leading-relaxed text-ink/80">{u.text}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/contact/?category=${c.id}`} className="mt-6 inline-block rounded-full bg-crimson px-8 py-4 font-semibold text-warm hover:bg-red">
                Enquire<span className="sr-only"> about {c.name}</span>
              </Link>
            </div>
          </div>
        </section>
      ))}
      <Seam from="warm" to="wine" />
    </main>
  );
}
