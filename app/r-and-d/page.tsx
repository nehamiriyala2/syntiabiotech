import type { Metadata } from 'next';
import { Banner, Split, Strip } from '@/components/ui/blocks';
import { STRAINS } from '@/content/site';

const title = 'R&D | Synthia Biotech';
const description = 'Research on Bacillus subtilis, B. licheniformis, B. coagulans and B. amyloliquefaciens at Synthia Biotech.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

// One illustrative photo per strain, in the order of STRAINS.
const PHOTOS = [
  ['rd-subtilis', 'Gloved hands holding two culture plates'],
  ['rd-licheniformis', 'A row of stainless steel fermentation tanks'],
  ['rd-coagulans', 'White capsules on a table'],
  ['rd-amylo', 'Sprouting grain with its roots visible'],
];

export default function Research() {
  return (
    <main className="page">
      <Banner image="rd-banner" alt="A gloved hand pouring liquid from a flask" title="Research and development"
        line="Research programs that develop improved Bacillus strains and formulations for diverse applications." />

      <section className="band">
        <div className="wrap intro">
          <h2>Research is the backbone of what we make</h2>
          <div>
            <p>With a focus on microbial technologies, fermentation sciences and functional ingredient development, we work to create safe, effective and sustainable products for real-world impact.</p>
            <p>By integrating modern biotechnology with practical applications, we develop novel feed additives, eco-friendly agricultural inputs and industrial biotechnologies, with testing protocols for quality and performance.</p>
          </div>
        </div>
      </section>

      {STRAINS.map((s, i) => (
        <Split key={s.name} image={PHOTOS[i][0]} alt={PHOTOS[i][1]} flip={i % 2 === 1} mist={i % 2 === 0}>
          <h2><i>{s.name}</i></h2>
          <p>{s.text}</p>
          <h3 className="mt-8">Current research focus</h3>
          <ul className="ticks">{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
        </Split>
      ))}

      <Strip title="Have a problem a Bacillus strain might solve?" />
    </main>
  );
}
