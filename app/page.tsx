import type { Metadata } from 'next';
import Link from 'next/link';
import Cell from '@/components/home/Cell';
import { INDUSTRY_CARDS, PILLARS, PRODUCT_PHOTOS, WHY } from '@/components/home/content';
import Heading from '@/components/home/Heading';
import Hero from '@/components/home/Hero';
import Steps from '@/components/home/Steps';
import { CATEGORIES, STRAINS } from '@/content/site';
import './home.css';

const title = 'Synthia Biotech | Bacillus solutions for farms, water and food';
const description = 'Bacillus-based solutions for agriculture, aquaculture, animal nutrition, wastewater treatment and the food industry.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

// One look per strain, in the order of STRAINS: photo, and how its cell is drawn (angle, spore).
const LOOKS: { photo: string; alt: string; angle: number; spore?: 'central' | 'end' }[] = [
  { photo: 'rd-subtilis', alt: 'Two red culture plates held in gloved hands', angle: -24, spore: 'central' },
  { photo: 'rd-licheniformis', alt: 'Stainless steel fermentation tanks', angle: 28, spore: 'central' },
  { photo: 'rd-coagulans', alt: 'White capsules on a pale surface', angle: -36, spore: 'end' },
  { photo: 'rd-amylo', alt: 'Sprouting grain with visible roots', angle: 18, spore: 'central' },
];

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

export default function Home() {
  return (
    <main className="hm">
      <Hero />

      <section className="hm-pillars" aria-labelledby="hm-pillars-title">
        <div className="hm-wrap">
          <Heading id="hm-pillars-title" text="Driven by *science,* powered by *nature*" />
          <div className="hm-pillar-grid">
            {PILLARS.map((p, i) => (
              <article key={p.title} className="hm-pillar" data-reveal="up">
                <figure><img src={`/images/${p.image}.webp`} alt={p.alt} loading="lazy" /></figure>
                <div>
                  <span aria-hidden>0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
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
          <div className="hm-who-text" data-reveal="up">
            <p className="hm-eyebrow">Who we are</p>
            <h2 id="hm-who-title">Innovating nature, empowering industries</h2>
            <p>Synthia Biotech Private Limited specializes in manufacturing novel bio-based products and technologies in agriculture, aquaculture, and animal health and nutrition.</p>
            <p>Our key focus is the bioconversion of readily renewable materials into bio-based chemicals.</p>
            <Link href="/about/" className="btn">About the company</Link>
          </div>
        </div>
      </section>

      <section className="hm-industries" aria-labelledby="hm-industries-title">
        <div className="hm-wrap">
          <Heading id="hm-industries-title" text="Industries we *serve*" />
          <ul className="hm-ind">
            {INDUSTRY_CARDS.map((c) => (
              <li key={c.title} data-reveal="up">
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
        <div className="hm-wrap">
          <Heading id="hm-why-title" text="Why *Synthia*" />
          <ul>
            {WHY.map((w, i) => (
              <li key={w.title} className={`hm-why-${i + 1}`} data-reveal="up">
                <b aria-hidden>{['i', 'ii', 'iii', 'iv'][i]}</b>
                <Icon d={w.icon} />
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-products" aria-labelledby="hm-products-title">
        <div className="hm-wrap">
          <Heading id="hm-products-title" text="Product *categories*" />
          <ul className="hm-prod">
            {CATEGORIES.map((c) => (
              <li key={c.id} data-reveal="up">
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
          <p data-reveal="up">One area of our research: biosurfactants and oil.</p>
        </header>
        <Steps />
      </section>

      <section className="hm-strains" aria-labelledby="hm-strains-title">
        <div className="hm-wrap">
          <Heading id="hm-strains-title" text="The strains we *research*" />
          <ol>
            {STRAINS.map((s, i) => (
              <li key={s.name} className={`hm-strain hm-s${i + 1}`} data-reveal="up">
                <figure>
                  <img src={`/images/${LOOKS[i].photo}.webp`} alt={LOOKS[i].alt} loading="lazy" />
                </figure>
                <div>
                  <svg viewBox="-110 -60 220 120" aria-hidden>
                    <g transform={`rotate(${LOOKS[i].angle}) scale(.95)`}><g className="hm-swim"><Cell spore={LOOKS[i].spore} /></g></g>
                  </svg>
                  <h3><i>{s.name}</i></h3>
                  <p>{s.text}</p>
                  <ul>{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
          <p className="hm-strain-note">Photographs and cell drawings are illustrative</p>
          <Link href="/r-and-d/" className="btn">Explore R&D</Link>
        </div>
      </section>
    </main>
  );
}
