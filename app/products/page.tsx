import type { Metadata } from 'next';
import Link from 'next/link';
import { Banner, Split } from '@/components/ui/blocks';
import { ENZYME_INTRO, ENZYME_USES, WASTEWATER } from '@/content/applications';
import { CATEGORIES } from '@/content/site';

const title = 'Products | Synthia Biotech';
const description = 'Bacillus-based probiotics, biofertilizers and biopesticides, aquaculture enhancers and industrial enzymes.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

const ALT: Record<string, string> = {
  probiotics: 'Chicks feeding on grass',
  'bio-inputs': 'A hand lifting dark, rich soil',
  aquaculture: 'Two shrimp under water',
  enzymes: 'A gloved hand holding a laboratory beaker',
};

export default function Products() {
  return (
    <main className="page">
      <Banner image="products-banner" alt="Ripening rice plants in a paddy field" title="Bacillus-based products"
        line="High-performance microbial solutions developed to address critical challenges in multiple industries." />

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

    </main>
  );
}
