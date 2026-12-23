import type { Metadata } from 'next';
import Link from 'next/link';
import { Banner, Split, Strip } from '@/components/ui/blocks';

const title = 'About | Synthia Biotech';
const description = 'Synthia Biotech Private Limited produces bio-based products from Bacillus species for agriculture, aquaculture and industry.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

const VALUES = [
  ['Research excellence', 'Continued investment in research to develop innovative microbial solutions.'],
  ['Product efficacy', 'Testing protocols check consistent product performance and safety.'],
  ['Environmental stewardship', 'Products meant to raise productivity while minimizing environmental impact.'],
];

// Only steps the company's own text supports. TODO: client to confirm the order.
const STEPS = [
  ['Renewable materials', 'Bioconversion starts from readily renewable materials.'],
  ['Bacillus strains', 'We work with high-performing Bacillus species.'],
  ['Fermentation', 'Fermentation produces high-quality microbial products at scale.'],
  ['Formulation', 'Tailored formulations address specific requirements.'],
  ['Testing', 'Testing protocols check consistent performance and safety.'],
  ['Application', 'Agriculture, aquaculture, animal nutrition and industry.'],
];

export default function About() {
  return (
    <main className="page">
      <Banner image="about-banner" alt="Laboratory flasks holding culture liquids" title="About Synthia Biotech"
        line="Innovating nature, empowering industries. Driven by science, powered by nature." />

      <Split image="about-story" alt="A scientist looking through a microscope">
        <h2>Our story</h2>
        <p>Synthia Biotech Private Limited specializes in manufacturing novel bio-based products and technologies with a unique and competitive cost and performance in agriculture, aquaculture, and animal health and nutrition.</p>
        <p>Our experience in fermentation engineering and materials science research, operation and manufacturing has catalyzed scientific and industrial research.</p>
        <p>Our key focus is the bioconversion of readily renewable materials into bio-based chemicals to enhance agricultural productivity, improve aquaculture yields, and control diseases in companion animals, poultry, swine and ruminants.</p>
        <p>Growing demand for healthy diets and wellness has prompted us to develop novel probiotic formulations combined with prebiotics, digestive enzymes, biosurfactants, L-lysine and L-methionine rich peptides, and organic acids for the improvement of soil, water, plant and animal health.</p>
      </Split>

      <Split image="about-mission" alt="Two hands holding soil with a young plant" flip mist>
        <h2>Our mission</h2>
        <p>To develop and deliver innovative Bacillus-based solutions that enhance agricultural productivity, improve aquaculture yields, and provide sustainable alternatives for industrial processes.</p>
        <h2 className="mt-10">Our vision</h2>
        <p>To be the global leader in microbial technology, recognized for our scientific innovation, product excellence, and measurable impact on sustainable development.</p>
        <p>We envision a world where beneficial microorganisms play a central role in addressing global challenges in food security, environmental conservation, and industrial efficiency.</p>
      </Split>

      <section className="band">
        <div className="wrap">
          <h2 className="band-title">What we value</h2>
          <div className="cards cards-3">
            {VALUES.map(([t, d], i) => (
              <article key={t} className="card pad lift" data-reveal="up"><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <div className="band-head">
            <h2>From raw material to application</h2>
            <p>How fermentation, formulation and testing fit together, in outline.</p>
          </div>
          <div className="timeline">
            <span aria-hidden className="timeline-line" data-reveal="line" />
            <ol>
              {STEPS.map(([t, d]) => <li key={t} data-reveal="up"><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
          </div>
        </div>
      </section>

      <Split image="about-focus" alt="A researcher examining a culture plate">
        <h2>R&D focus</h2>
        <p>Our research programs develop improved Bacillus strains and formulations for diverse applications, with a focus on microbial technologies, fermentation sciences and functional ingredient development.</p>
        <Link href="/r-and-d/" className="btn">See our research</Link>
      </Split>

      <Strip />
    </main>
  );
}
