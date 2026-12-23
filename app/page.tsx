import type { Metadata } from 'next';
import Link from 'next/link';
import Cell from '@/components/home/Cell';
import { INDUSTRY_CARDS, PILLARS, PRODUCT_PHOTOS, WHY } from '@/components/home/content';
import Hero from '@/components/home/Hero';
import Steps from '@/components/home/Steps';
import Tilt from '@/components/home/Tilt';
import { Strip } from '@/components/ui/blocks';
import { CATEGORIES, STRAINS } from '@/content/site';
import './home.css';

const title = 'Synthia Biotech | Bacillus solutions for farms, water and food';
const description = 'Bacillus-based solutions for agriculture, aquaculture, animal nutrition, wastewater treatment and the food industry.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

// One look per strain, in the order of STRAINS: photo, and how its cells are drawn (x, y, angle, spore).
const LOOKS: { photo: string; alt: string; cells: [number, number, number, ('central' | 'end')?][] }[] = [
  { photo: 'rd-subtilis', alt: 'Two red culture plates held in gloved hands', cells: [[150, 130, -24, 'central']] },
  { photo: 'rd-licheniformis', alt: 'Stainless steel fermentation tanks', cells: [[76, 190, -32], [160, 138, -32, 'central'], [244, 86, -32]] },
  { photo: 'rd-coagulans', alt: 'White capsules on a pale surface', cells: [[130, 92, 16, 'end'], [178, 184, -12, 'end']] },
  { photo: 'rd-amylo', alt: 'Sprouting grain with visible roots', cells: [[100, 84, 62], [196, 134, 20, 'central'], [118, 200, -38]] },
];

export default function Home() {
  return (
    <main className="hm">
      <Hero />
      <Tilt />

      <section className="hm-pillars" aria-labelledby="hm-pillars-title">
        <div className="hm-wrap">
          <h2 id="hm-pillars-title" className="hm-display">
            <span data-reveal="up">Driven by science,</span> <span data-reveal="up">powered by nature</span>
          </h2>
          <div className="hm-pillar-row">
            {PILLARS.map((p, i) => (
              <article key={p.title} className="hm-pillar">
                <figure data-reveal="mask"><img src={`/images/${p.image}.webp`} alt={p.alt} loading="lazy" /></figure>
                <div data-reveal="up">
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
            <Link href="/about/" className="btn hm-btn-orange">About the company</Link>
          </div>
        </div>
      </section>

      <section className="hm-industries" aria-labelledby="hm-industries-title">
        <div className="hm-wrap">
          <h2 id="hm-industries-title" className="hm-display" data-reveal="up">Industries we serve</h2>
          <ul className="hm-ind">
            {INDUSTRY_CARDS.map((c) => (
              <li key={c.title} data-reveal="up">
                <article className="hm-tilt" data-tilt>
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
          <h2 id="hm-why-title" className="hm-display">Why Synthia</h2>
          <ul>
            {WHY.map((w) => (
              <li key={w.title} data-reveal="up">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={w.icon} /></svg>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-products" aria-labelledby="hm-products-title">
        <div className="hm-wrap">
          <h2 id="hm-products-title" className="hm-display" data-reveal="up">Product categories</h2>
          <ul className="hm-prod">
            {CATEGORIES.map((c) => (
              <li key={c.id} data-reveal="up">
                <article className="hm-tilt" data-tilt>
                  <figure><img src={`/images/${PRODUCT_PHOTOS[c.id].image}.webp`} alt={PRODUCT_PHOTOS[c.id].alt} loading="lazy" /></figure>
                  <div>
                    <h3>{c.name}</h3>
                    <p>{c.text}</p>
                    <Link href={`/contact/?category=${c.id}`} className="btn">Enquire<span className="sr-only"> about {c.name}</span></Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-science" aria-labelledby="hm-how-title">
        <header className="hm-wrap" data-reveal="up">
          <h2 id="hm-how-title" className="hm-display">How Bacillus works</h2>
          <p>One area of our research: biosurfactants and oil.</p>
        </header>
        <Steps />
      </section>

      <section className="hm-strains" aria-labelledby="hm-strains-title">
        <div className="hm-wrap">
          <h2 id="hm-strains-title" className="hm-display" data-reveal="up">The strains we research</h2>
          <ol>
            {STRAINS.map((s, i) => (
              <li key={s.name} className={`hm-strain hm-s${i + 1}`} style={{ top: `calc(var(--header) + ${16 + i * 14}px)` }}>
                <div className="hm-strain-text">
                  <span aria-hidden>0{i + 1}</span>
                  <h3><i>{s.name}</i></h3>
                  <p>{s.text}</p>
                  <ul>{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
                </div>
                <figure>
                  <img src={`/images/${LOOKS[i].photo}.webp`} alt={LOOKS[i].alt} loading="lazy" />
                  <svg viewBox="0 0 320 260" aria-hidden>
                    <circle cx="160" cy="130" r="122" className="hm-dish" />
                    {LOOKS[i].cells.map(([x, y, a, spore], k) => (
                      <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
                        <g className="hm-swim" style={{ animationDelay: `${k * -2}s` }}><Cell spore={spore} /></g>
                      </g>
                    ))}
                  </svg>
                  <figcaption>Illustration</figcaption>
                </figure>
              </li>
            ))}
          </ol>
          <Link href="/r-and-d/" className="btn">Explore R&D</Link>
        </div>
      </section>

      <Strip />
    </main>
  );
}
