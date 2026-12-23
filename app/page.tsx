import type { Metadata } from 'next';
import Link from 'next/link';
import { INDUSTRY_CARDS, PILLARS, PRODUCT_PHOTOS, WHY } from '@/components/home/content';
import Steps from '@/components/home/Steps';
import { Strip } from '@/components/ui/blocks';
import { CATEGORIES, STRAINS } from '@/content/site';

const title = 'Synthia Biotech | Bacillus solutions for farms, water and food';
const description = 'Bacillus-based solutions for agriculture, aquaculture, animal nutrition, wastewater treatment and the food industry.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

const Photo = ({ name, alt }: { name: string; alt: string }) => (
  <div className="photo" data-reveal="mask"><img src={`/images/${name}.webp`} alt={alt} loading="lazy" /></div>
);

export default function Home() {
  return (
    <main className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <img data-parallax alt="Green crop fields under a blue sky" fetchPriority="high" src="/images/hero-1400.webp"
            srcSet="/images/hero-800.webp 800w, /images/hero-1400.webp 1400w, /images/hero-2000.webp 2000w, /images/hero-2800.webp 2800w" sizes="100vw" />
        </div>
        <div className="wrap hero-text">
          <h1 id="hero-title">Bacillus solutions for farms, water and food</h1>
          <p>For agriculture, aquaculture, animal nutrition, wastewater treatment and the food industry.</p>
          <div className="btns">
            <Link href="/products/" className="btn">Explore products</Link>
            <Link href="/contact/" className="btn btn-alt">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="band-title">Driven by science, powered by nature</h2>
          <div className="cards cards-3">
            {PILLARS.map((p, i) => (
              <article key={p.title} className="card lift" data-reveal="up">
                <Photo name={p.image} alt={p.alt} />
                <div className="pad">
                  <span className="num">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap grid12 who">
          <div className="who-photos">
            <Photo name="who-colonies" alt="Bacterial colonies on a culture plate" />
            <Photo name="who-lab" alt="A scientist using a pipette" />
          </div>
          <div className="who-text" data-reveal="up">
            <p className="eyebrow">Who we are</p>
            <h2>Innovating nature, empowering industries</h2>
            <p>Synthia Biotech Private Limited specializes in manufacturing novel bio-based products and technologies in agriculture, aquaculture, and animal health and nutrition.</p>
            <p>Our key focus is the bioconversion of readily renewable materials into bio-based chemicals.</p>
            <Link href="/about/" className="btn">About the company</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="band-title">Industries we serve</h2>
          <div className="cards cards-5">
            {INDUSTRY_CARDS.map((c) => (
              <article key={c.title} className="card lift compact" data-reveal="up">
                <Photo name={c.image} alt={c.alt} />
                <div className="pad"><h3>{c.title}</h3><p>{c.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <h2 className="band-title">Why Synthia</h2>
          <div className="cards cards-2">
            {WHY.map((w) => (
              <div key={w.title} className="card why" data-reveal="up">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={w.icon} /></svg>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="band-title">Product categories</h2>
          <div className="cards cards-4">
            {CATEGORIES.map((c) => (
              <article key={c.id} className="card lift product" data-reveal="up">
                <Photo name={PRODUCT_PHOTOS[c.id].image} alt={PRODUCT_PHOTOS[c.id].alt} />
                <div className="pad">
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  <Link href={`/contact/?category=${c.id}`} className="btn">Enquire<span className="sr-only"> about {c.name}</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <div className="band-head">
            <h2>How Bacillus works</h2>
            <p>One area of our research: biosurfactants and oil.</p>
            <span className="note">Simplified illustration</span>
          </div>
          <Steps />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="band-title">The strains we research</h2>
          <div className="cards cards-4">
            {STRAINS.map((s) => (
              <article key={s.name} className="card pad lift strain" data-reveal="up">
                <h3><i>{s.name}</i></h3>
                <p>{s.text}</p>
                <ul>{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="mt-10"><Link href="/r-and-d/" className="btn btn-alt">Explore R&D</Link></p>
        </div>
      </section>

      <Strip />
    </main>
  );
}
