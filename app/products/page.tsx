import type { Metadata } from 'next';
import Link from 'next/link';
import { Split } from '@/components/ui/blocks';
import Cinema from '@/components/motion/Cinema';
import Catalog from '@/components/products/Catalog';
import CleanerByNature from '@/components/products/Promise';
import Switcher from '@/components/products/Switcher';
import '@/components/products/products.css';
import '@/components/products/chapter.css';
import { ENZYME_INTRO, ENZYME_USES, WASTEWATER } from '@/content/applications';
import { CATEGORIES } from '@/content/site';

const title = 'Products | Synthia Biotech';
const description = 'Personal and home care products, and Bacillus-based probiotics, biofertilizers and biopesticides, aquaculture enhancers and industrial enzymes.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

const ALT: Record<string, string> = {
  probiotics: 'Chicks feeding on grass',
  'bio-inputs': 'A hand lifting dark, rich soil',
  aquaculture: 'Two shrimp under water',
  enzymes: 'A gloved hand holding a laboratory beaker',
};

// slide 8
const CARE = [
  ['care-personal', 'Personal Care', 'Personal care solutions designed for effective cleansing, skin compatibility and everyday care.'],
  ['care-home', 'Home Care', 'Innovative cleaning solutions designed to maintain cleanliness, hygiene and freshness across everyday household surfaces.'],
  ['care-fabric', 'Fabric & Laundry Care', 'Advanced fabric care solutions developed to tackle everyday stains, dirt and laundry challenges while caring for textiles.'],
  ['care-produce', 'Produce Care', 'Specially developed to help remove surface dirt and pesticide residues from fruits and vegetables, supporting cleaner produce.'],
];

export default function Products() {
  return (
    <main className="page shop" data-gsap>
      <section className="phero">
        <img src="/images/products-banner-1600.webp" srcSet="/images/products-banner-800.webp 800w, /images/products-banner-1600.webp 1600w, /images/products-banner-2400.webp 2400w" sizes="100vw" alt="Ripening rice plants in a paddy field" fetchPriority="high" data-zoom />
        <div className="wrap">
          <h1 data-split="chars">Our innovative products</h1>
          <p data-split="lines" data-delay="0.7">Personal and home care products, and Bacillus-based solutions for industry.</p>
          <a className="btn" href="#home-care">See them work</a>
        </div>
      </section>

      <Switcher />

      <section id="home-care" className="band">
        <div className="wrap">
          <div className="band-head prose">
            <h2 data-split="words">Our personal and home care products</h2>
            <p data-reveal="up">19 products in 7 categories. Scroll through each one, or move the slider under its picture to run the demonstration yourself.</p>
          </div>
          <ul className="cards cards-4 care" data-rise>
            {CARE.map(([img, t, d]) => (
              <li key={img}><img src={`/images/ppt/${img}.webp`} alt="" loading="lazy" /><div><h3>{t}</h3><p>{d}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <Catalog />

      <CleanerByNature />

      <div id="bacillus">
      <div className="band" style={{ paddingBottom: 32 }}>
        <div className="wrap band-head prose" style={{ marginBottom: 0 }}>
          <h2>Bacillus-based products</h2>
          <p>High-performance microbial solutions developed to address critical challenges in multiple industries.</p>
        </div>
      </div>

      <nav aria-label="On this page" className="jump">
        <ul className="wrap jump-cards">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`}><img src={`/images/cat-${c.id}.webp`} alt="" />{c.name}</a>
            </li>
          ))}
        </ul>
        <ul className="wrap">
          {[['enzyme-applications', 'Enzyme applications'], ['wastewater', 'Wastewater treatment']].map(([id, name]) => (
            <li key={id}><a href={`#${id}`}>{name}</a></li>
          ))}
        </ul>
      </nav>

      {CATEGORIES.map((c, i) => (
        <Split key={c.id} id={c.id} image={`cat-${c.id}`} alt={ALT[c.id]} flip={i % 2 === 1} mist={i % 2 === 1}>
          <h2>{c.name}</h2>
          <p>{c.text}</p>
          <dl className="uses">
            {c.uses.map((u) => <div key={u.title}><dt>{u.title}</dt><dd>{u.text}</dd></div>)}
          </dl>
          <Link href={`/contact/?category=${c.id}`} className="btn">Enquire<span className="sr-only"> about {c.name}</span></Link>
        </Split>
      ))}

      <section id="enzyme-applications" className="band">
        <div className="wrap">
          <div className="band-head prose">
            <h2>Where Bacillus enzymes are used</h2>
            {ENZYME_INTRO.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="cards cards-4">
            {ENZYME_USES.map(([t, d]) => <article key={t} className="card pad lift" data-reveal="up"><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>

      <section id="wastewater" className="band mist">
        <div className="wrap">
          <div className="band-head prose">
            <h2>Bacillus in wastewater treatment</h2>
            <p>Bacillus strains degrade organic waste, fats and oils, aiding efficient wastewater purification. They also help neutralize toxins and odors.</p>
          </div>
          <div className="cards cards-3">
            {WASTEWATER.map(([t, d]) => <article key={t} className="card pad lift" data-reveal="up"><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>
      </div>

      <Cinema />
    </main>
  );
}
