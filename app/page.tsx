import type { Metadata } from 'next';
import Link from 'next/link';
import Deck from '@/components/home/Deck';
import { INDUSTRY_CARDS, PILLARS, PRODUCT_PHOTOS, WHY } from '@/components/home/content';
import Heading from '@/components/home/Heading';
import Hero from '@/components/home/Hero';
import Motion from '@/components/home/Motion';
import Steps from '@/components/home/Steps';
import Words from '@/components/home/Words';
import { CATEGORIES } from '@/content/site';
import './home.css';

const title = 'Synthia Biotech | Bacillus solutions for farms, homes and personal care';
const description = 'Bacillus-based solutions for agriculture, aquaculture, animal nutrition, and home and personal care.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

export default function Home() {
  return (
    <main className="hm">
      <Motion />
      <Hero />

      <section className="hm-pillars" aria-labelledby="hm-pillars-title">
        <div className="hm-wrap">
          <Heading id="hm-pillars-title" text="Driven by *science,* powered by *nature*" />
          <div className="hm-pillar-grid">
            {PILLARS.map((p, i) => (
              <article key={p.title} className="hm-pillar">
                <figure data-reveal="zoom"><img src={`/images/${p.image}.webp`} alt={p.alt} loading="lazy" /></figure>
                <div data-reveal={i === 0 ? 'left' : 'right'}>
                  <span aria-hidden data-reveal="num">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p data-reveal="text"><Words text={p.text} /></p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hm-who" aria-labelledby="hm-who-title">
        <div className="hm-wrap hm-who-grid">
          <figure className="hm-who-a" data-reveal="mask"><img src="/images/who-colonies.webp" alt="Bacterial colonies on a culture plate" loading="lazy" /></figure>
          <figure className="hm-who-b" data-reveal="mask"><img src="/images/who-lab.webp" alt="A scientist using a pipette" loading="lazy" /></figure>
          <div className="hm-who-text">
            <p className="hm-eyebrow" data-reveal="num">Who we are</p>
            <h2 id="hm-who-title">Innovating nature, empowering industries</h2>
            <p data-reveal="text" data-from="right"><Words text="Synthia Biotech Private Limited specializes in manufacturing novel bio-based products and technologies in agriculture, aquaculture, animal health and nutrition, and home and personal care." /></p>
            <p data-reveal="text" data-from="right"><Words text="Our key focus is the bioconversion of readily renewable materials into bio-based chemicals." /></p>
            <div data-reveal="right"><Link href="/about/" className="btn">About the company</Link></div>
          </div>
        </div>
      </section>

      <section className="hm-industries" aria-labelledby="hm-industries-title">
        <div className="hm-wrap">
          <Heading id="hm-industries-title" text="Industries we *serve*" />
          <ul className="hm-ind" data-gsap>
            {INDUSTRY_CARDS.map((c) => (
              <li key={c.title}>
                <article tabIndex={0}>
                  <img src={`/images/${c.image}.webp`} alt={c.alt} loading="lazy" />
                  <div><h3>{c.title}</h3><p>{c.text}</p></div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-why" aria-labelledby="hm-why-title">
        <div className="hm-wrap hm-why-grid">
          <Heading id="hm-why-title" text="Why *Synthia*" />
          <div className="hm-why-track">
            <span className="hm-why-line" aria-hidden><i /></span>
            <ol>
              {WHY.map((w) => (
                <li key={w.title}>
                  <Icon d={w.icon} />
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="hm-products" aria-labelledby="hm-products-title">
        <div className="hm-wrap">
          <Heading id="hm-products-title" text="Product *categories*" />
          <ul className="hm-prod">
            {CATEGORIES.map((c) => (
              <li key={c.id} data-reveal="card">
                <article>
                  <figure><img src={`/images/${PRODUCT_PHOTOS[c.id].image}.webp`} alt={PRODUCT_PHOTOS[c.id].alt} loading="lazy" /></figure>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  <ul>{c.uses.slice(0, 3).map((u) => <li key={u.title}>{u.title}</li>)}</ul>
                  <Link href={`/contact/?category=${c.id}`} className="link-btn">Enquire<span className="sr-only"> about {c.name}</span></Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-science" aria-labelledby="hm-how-title">
        <header className="hm-wrap">
          <Heading id="hm-how-title" text="How *Bacillus* works" />
          <p data-reveal="text" data-from="left"><Words text="One area of our research: biosurfactants and oil." /></p>
        </header>
        <Steps />
      </section>

      <section className="hm-strains" aria-labelledby="hm-strains-title">
        <div className="hm-wrap">
          <Heading id="hm-strains-title" text="The strains we *research*" />
          <Deck />
          <p className="hm-strain-note" data-reveal="num">Photographs and cell drawings are illustrative</p>
          <div data-reveal="up"><Link href="/r-and-d/" className="btn">Explore R&D</Link></div>
        </div>
      </section>
    </main>
  );
}
