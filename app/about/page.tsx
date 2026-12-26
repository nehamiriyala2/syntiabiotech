import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/about/Hero';
import Journey, { type Stage } from '@/components/about/Journey';
import Species from '@/components/about/Species';
import Story from '@/components/about/Story';
import { STRAINS } from '@/content/site';
import './about.css';

const title = 'About | Synthia Biotech';
const description = 'Synthia Biotech Private Limited produces bio-based products from Bacillus species for agriculture, aquaculture and industry.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

const VALUES = [
  ['Research excellence', 'Continued investment in research to develop innovative microbial solutions.'],
  ['Product efficacy', 'Testing protocols check consistent product performance and safety.'],
  ['Environmental stewardship', 'Products meant to raise productivity while minimizing environmental impact.'],
];

// Only steps the company's own text supports. TODO: client to confirm the order.
const STAGES: Stage[] = [
  { title: 'Renewable materials', text: 'Bioconversion starts from readily renewable materials.', photos: [['about/renewable', 'A hand brushing ripe grain in a field']] },
  { title: 'Bacillus strains', text: 'We work with high-performing Bacillus species.', photos: [['about/strains', 'Microbial colonies growing on a culture dish']] },
  { title: 'Fermentation', text: 'Fermentation produces high-quality microbial products at scale.', photos: [['about/fermentation', 'Stainless steel process vessels and pipework']] },
  { title: 'Formulation', text: 'Tailored formulations address specific requirements.', photos: [['about/formulation', 'A set of unlabelled amber formulation bottles']] },
  { title: 'Testing', text: 'Testing protocols check consistent performance and safety.', photos: [['about/testing', 'A glass sample vial standing in a laboratory rack']] },
  {
    title: 'Application', text: 'Agriculture, aquaculture, animal nutrition and industry.',
    photos: [['about/agriculture', 'A farmer working in a flooded rice field'], ['about/aquaculture', 'Aquaculture ponds beside a farm house'], ['about/animal', 'Dairy cows in a green pasture'], ['about/wastewater', 'Water treatment settling tanks seen from above']],
  },
];

const STORY_LEAD = 'Synthia Biotech Private Limited specializes in manufacturing novel bio-based products and technologies with a unique and competitive cost and performance in agriculture, aquaculture, and animal health and nutrition.';
const STORY = [
  { title: 'Fermentation and materials science', image: 'about-story', alt: 'A scientist looking through a microscope',
    text: 'Our experience in fermentation engineering and materials science research, operation and manufacturing has catalyzed scientific and industrial research.' },
  { title: 'Bioconversion of renewable materials', image: 'about/bioconversion', alt: 'Dark, crumbly soil',
    text: 'Our key focus is the bioconversion of readily renewable materials into bio-based chemicals to enhance agricultural productivity, improve aquaculture yields, and control diseases in companion animals, poultry, swine and ruminants.' },
  { title: 'Probiotic formulations', image: 'about/probiotics', alt: 'Bottles moving along a production line',
    text: 'Growing demand for healthy diets and wellness has prompted us to develop novel probiotic formulations combined with prebiotics, digestive enzymes, biosurfactants, L-lysine and L-methionine rich peptides, and organic acids for the improvement of soil, water, plant and animal health.' },
];

export default function About() {
  return (
    <main className="ab">
      <Hero />

      <section id="story" className="ab-story" aria-labelledby="ab-story-title">
        <Story lead={STORY_LEAD} steps={STORY} />
      </section>

      <section className="ab-dark ab-bacillus" aria-labelledby="ab-bacillus-title">
        <div className="ab-wrap">
          <header className="ab-head" data-reveal="up">
            <h2 id="ab-bacillus-title" className="ab-display">Bacillus technology</h2>
            <p>Our research programs develop improved Bacillus strains and formulations for diverse applications.</p>
          </header>
          <Species strains={STRAINS} />
        </div>
      </section>

      <section className="ab-journey-band" aria-labelledby="ab-journey-title">
        <header className="ab-wrap ab-head" data-reveal="up">
          <h2 id="ab-journey-title" className="ab-display">From raw material to application</h2>
          <p>How fermentation, formulation and testing fit together, in outline.</p>
        </header>
        <Journey stages={STAGES} />
      </section>

      <section className="ab-craft" aria-label="Fermentation, production and R&D">
        <div className="ab-wrap ab-craft-grid">
          <figure className="ab-craft-photo" data-reveal="mask">
            <img src="/images/about-focus.webp" alt="A researcher examining a culture plate" loading="lazy" />
          </figure>
          <article className="ab-craft-a" data-reveal="up">
            <h2>Fermentation technology</h2>
            <p>Fermentation produces high-quality microbial products at scale.</p>
          </article>
          <article className="ab-craft-b" data-reveal="up">
            <h2>Production</h2>
            <p>Experience in fermentation engineering and materials science, from research to manufacturing.</p>
          </article>
          <article className="ab-craft-c" data-reveal="up">
            <h2>R&D focus</h2>
            <p>Our research programs develop improved Bacillus strains and formulations for diverse applications, with a focus on microbial technologies, fermentation sciences and functional ingredient development.</p>
            <Link href="/r-and-d/" className="link-btn mt-4">See our research</Link>
          </article>
        </div>
      </section>

      <section className="ab-mission" aria-labelledby="ab-mission-title">
        <figure className="ab-mission-photo">
          <img src="/images/about-mission.webp" alt="Two hands holding soil with a young plant" loading="lazy" className="ab-drift" />
        </figure>
        <div className="ab-mission-text">
          <h2 id="ab-mission-title">Our mission</h2>
          <p className="ab-statement" data-reveal="up">To develop and deliver innovative Bacillus-based solutions that enhance agricultural productivity, improve aquaculture yields, and provide sustainable alternatives for industrial processes.</p>
        </div>
      </section>

      <section className="ab-vision" aria-labelledby="ab-vision-title">
        <div className="ab-wrap">
          <h2 id="ab-vision-title">Our vision</h2>
          <p className="ab-statement" data-reveal="up">To be the global leader in microbial technology, recognized for our scientific innovation, product excellence, and measurable impact on sustainable development.</p>
          <p className="ab-aside" data-reveal="up">We envision a world where beneficial microorganisms play a central role in addressing global challenges in food security, environmental conservation, and industrial efficiency.</p>
        </div>
      </section>

      <section className="ab-values" aria-labelledby="ab-values-title">
        <div className="ab-wrap">
          <h2 id="ab-values-title">What we value</h2>
          <ol>
            {VALUES.map(([t, d], i) => (
              <li key={t} data-reveal="up"><span aria-hidden>0{i + 1}</span><h3>{t}</h3><p>{d}</p><b aria-hidden>→</b></li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
