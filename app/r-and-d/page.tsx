import type { Metadata } from 'next';
import Link from 'next/link';
import Chart from '@/components/research/Chart';
import Compare from '@/components/research/Compare';
import Rail from '@/components/research/Rail';
import Cinema from '@/components/motion/Cinema';
import Particles from '@/components/motion/Particles';
import Numbers from '@/components/research/Numbers';
import Science from '@/components/research/Science';
import { Split } from '@/components/ui/blocks';
import { STRAINS } from '@/content/site';
import '@/components/research/research.css';
import '@/components/research/cinema.css';

const title = 'R&D | Synthia Biotech';
const description = 'Microbial biotechnology, enzyme technology and advanced formulation science at Synthia Biotech: stain studies, mechanisms and Bacillus research.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

// slide 10: the four technologies, each told in its own layout
const TECH = {
  microbial: {
    title: 'Microbial Technology',
    lead: 'Biosurfactants and microbial-derived functional ingredients.',
    text: 'We harness microbial-derived biosurfactants alongside plant-based surfactants, and study how they can contribute to surface activity and emulsification in cleaning and care formulations.',
    notes: ['Microbial biosurfactants', 'Functional ingredients', 'Bacillus research'],
    alt: 'Bacterial colonies on a culture plate',
  },
  enzyme: {
    title: 'Enzyme Technology',
    lead: 'Targeted action on different organic stain residues.',
    text: 'Enzyme-assisted cleaning studies look at how Protease, Lipase, Amylase and Cellulase act on the residues they are able to break down.',
    notes: ['Protease', 'Lipase', 'Amylase', 'Cellulase'],
    alt: 'A pipette filling a multi-well assay plate',
  },
  bioprocess: {
    title: 'Bioprocess Engineering',
    lead: 'Biological production and process optimisation.',
    text: 'With a focus on fermentation sciences and functional ingredient development, we work on how biological ingredients are produced and how those processes can be optimised.',
    notes: ['Fermentation', 'Biological production', 'Process optimisation'],
    alt: 'Stainless steel pipework in a processing plant',
  },
  formulation: {
    title: 'Formulation Science',
    lead: 'Ingredient compatibility and performance evaluation.',
    text: 'We examine surfactant interactions, wetting, emulsification, detergency and formulation stability to understand product behaviour under defined application conditions.',
    notes: ['Wetting', 'Emulsification', 'Detergency', 'Stability'],
    alt: 'A chemist pouring liquids into a flask',
  },
};

const Notes = ({ items }: { items: string[] }) => <ul className="tech-notes" data-rise>{items.map((n) => <li key={n}>{n}</li>)}</ul>;

// slide 14
const HIGHLIGHTS = [
  ['10+', 'Stain Types Tested', 'Evaluated against diverse everyday stains.'],
  ['Up to 95%', 'Cleaning Efficiency', 'Maximum measured stain-removal efficiency. It is not a guaranteed result for every stain or product.'],
  ['4+', 'Enzyme Technologies', 'Protease, Lipase, Amylase and Cellulase explored.'],
  ['Multi Level', 'Performance Validation', 'Visual, microscopic and quantitative assessment.'],
];

// slide 15, each with a small moving diagram
const drop = 'M32 12q12 17 12 25a12 12 0 0 1-24 0q0-8 12-25z';
const ADVANTAGES: [string, string, React.ReactNode][] = [
  ['Enhanced Surface Wetting', 'Surfactants help formulations spread across surfaces, improving contact with dirt and residues.',
    <><path className="ic-base" d="M6 52h52" /><path className="ic-spread" d={drop} /></>],
  ['Effective Emulsification', 'Surfactant systems help disperse oily and greasy contaminants into the aqueous phase.',
    <>{[[20, 24], [44, 22], [32, 46]].map(([x, y]) => <g key={x} className="ic-float"><circle className="ic-ring" cx={x} cy={y} r="11" /><circle cx={x} cy={y} r="4.5" /></g>)}</>],
  ['Targeted Enzymatic Action', 'Selected enzymes break down susceptible organic residues, supporting targeted cleaning performance.',
    <><path className="ic-bite" d="M24 32l17-11a20 20 0 1 0 0 22z" />{[46, 54].map((x) => <circle key={x} className="ic-feed" cx={x} cy="32" r="3.5" />)}</>],
  ['Improved Soil Dispersion', 'Functional ingredients help keep loosened contaminants dispersed, supporting their removal.',
    <>{[[32, 32, -20, -18], [32, 32, 20, -14], [32, 32, -16, 20], [32, 32, 19, 17], [32, 32, 0, 0]].map(([x, y, dx, dy]) => <circle key={`${dx}${dy}`} className="ic-part" cx={x} cy={y} r="5" style={{ '--x': `${dx}px`, '--y': `${dy}px` } as React.CSSProperties} />)}</>],
  ['Application-Specific Performance', 'Ingredient combinations are selected to meet the cleaning, surface-care or personal-care requirements of each formulation.',
    <><circle className="ic-ring" cx="32" cy="32" r="24" /><circle className="ic-ring ic-pulse" cx="32" cy="32" r="14" /><circle cx="32" cy="32" r="5" /></>],
  ['Formulation Compatibility & Stability', 'Research-driven ingredient selection and optimization help develop stable, functional formulations.',
    <><path className="ic-base" d="M32 7l21 8v16c0 14-9 22-21 27-12-5-21-13-21-27V15z" /><path className="ic-tick" d="M22 32l7 7 14-15" pathLength="1" /></>],
];

// One illustrative photo per strain, in the order of STRAINS.
const PHOTOS = [
  ['rd/strain-subtilis', 'Colonies growing on a dark culture plate'],
  ['rd/strain-licheniformis', 'Stainless steel tanks in a dim hall'],
  ['rd/strain-coagulans', 'Capsules and tablets on white spoons'],
  ['rd/strain-amylo', 'Seedlings coming up through dark soil'],
];

// one photo per mechanism, in the order of ADVANTAGES
const MECH_PHOTOS = [
  ['wetting', 'Water droplets resting on a colourful surface'],
  ['emulsify', 'Droplets of oil suspended in liquid'],
  ['enzymatic', 'A ball-and-stick model of a molecule'],
  ['dispersion', 'Foam and bubbles against a dark ground'],
  ['application', 'Sample vials filled with liquid in a row'],
  ['stability', 'A rack of capped sample tubes'],
];

export default function Research() {
  return (
    <main className="page rd" data-gsap>
      {/* 01 · cinematic opening */}
      <section className="hero-x">
        <div className="hero-x-bg"><img src="/images/rd/hero-dark.webp" alt="" width="1800" height="1200" fetchPriority="high" data-zoom /></div>
        <Particles />
        <div className="wrap hero-x-text">
          <p className="rd-eyebrow">Research &amp; Development</p>
          <h1 data-split="chars">Advancing Everyday Care Through Biotechnology</h1>
          <p className="hero-x-sub" data-split="lines" data-delay="0.9">Microbial biotechnology, enzyme technology and advanced formulation science, for personal care, home care and hygiene.</p>
          <a className="btn" href="#introduction">Discover the science</a>
        </div>
      </section>

      {/* 02 · introduction, split screen */}
      <section className="intro-x" id="introduction">
        <div className="wrap intro-x-grid">
          <div className="intro-x-copy">
            <h2 data-split="words">Biology, turned into everyday products</h2>
            <p data-split="lines">At Synthia Biotech, our R&amp;D initiatives are driven by the integration of microbial biotechnology, enzyme technology and advanced formulation science to create innovative solutions for personal care, home care and hygiene applications.</p>
            <p data-split="lines">By harnessing the functional potential of microbial-derived biosurfactants, plant-based surfactants and biologically active enzymes, we develop application-oriented formulations designed to enhance cleansing efficiency, improve product functionality and support sustainable hygiene practices.</p>
            <p data-split="lines">Our approach combines biological ingredient development, scientific formulation engineering and experimental performance evaluation to translate biotechnology into practical products for everyday use. From molecular-level mechanisms to real-world application testing, every development initiative is guided by scientific understanding, formulation compatibility and performance validation.</p>
          </div>
          <div className="intro-x-photo" data-clip="up"><img src="/images/rd/hero.webp" alt="A scientist pipetting samples into laboratory tubes" width="1100" height="880" loading="lazy" /></div>
        </div>
      </section>

      {/* 03 · four technologies, four layouts */}
      <section className="tech tech-microbial">
        <div className="wrap tech-intro">
          <p className="rd-eyebrow">Our scientific expertise</p>
          <h2 data-split="words">Four technologies behind every formulation</h2>
        </div>
        <div className="wrap tech-row">
          <figure className="tech-photo" data-clip="left"><img src="/images/rd/microbial.webp" alt={TECH.microbial.alt} width="640" height="440" loading="lazy" /></figure>
          <div className="tech-copy">
            <h3 data-split="words">{TECH.microbial.title}</h3>
            <p className="tech-lead" data-reveal="up">{TECH.microbial.lead}</p>
            <p data-reveal="up">{TECH.microbial.text}</p>
            <Notes items={TECH.microbial.notes} />
          </div>
        </div>
      </section>

      <section className="tech mist">
        <div className="wrap tech-row flip">
          <figure className="tech-figure">
            <div className="tech-photo" data-clip="right"><img src="/images/rd/enzyme.webp" alt={TECH.enzyme.alt} width="640" height="440" loading="lazy" /></div>
            <Notes items={TECH.enzyme.notes} />
          </figure>
          <div className="tech-copy">
            <h3 data-split="words">{TECH.enzyme.title}</h3>
            <p className="tech-lead" data-reveal="up">{TECH.enzyme.lead}</p>
            <p data-reveal="up">{TECH.enzyme.text}</p>
          </div>
        </div>
      </section>

      <section className="tech-full">
        <div className="tech-bg"><img src="/images/rd/bioprocess.webp" alt={TECH.bioprocess.alt} width="1800" height="1100" loading="lazy" data-zoom /></div>
        <div className="wrap">
          <div className="tech-card" data-reveal="up">
            <h3>{TECH.bioprocess.title}</h3>
            <p className="tech-lead">{TECH.bioprocess.lead}</p>
            <p>{TECH.bioprocess.text}</p>
            <Notes items={TECH.bioprocess.notes} />
          </div>
        </div>
      </section>

      <section className="tech">
        <div className="wrap tech-row flip">
          <div className="tech-orbit">
            <div className="tech-round" data-clip="up"><img src="/images/rd/formulation.webp" alt={TECH.formulation.alt} width="640" height="440" loading="lazy" /></div>
            <svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="178" /><circle cx="200" cy="200" r="196" /></svg>
            <Notes items={TECH.formulation.notes} />
          </div>
          <div className="tech-copy">
            <h3 data-split="words">{TECH.formulation.title}</h3>
            <p className="tech-lead" data-reveal="up">{TECH.formulation.lead}</p>
            <p data-reveal="up">{TECH.formulation.text}</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="band-head rd-center">
            <h2>The Numbers Behind Our Innovation</h2>
            <p>Engineering biology. Advancing everyday care.</p>
            <p>A portfolio of science-driven solutions powered by microbial innovation, enzyme technology and advanced formulation research.</p>
          </div>
          <Numbers />
          <h3 className="rd-sub">7-in-1</h3>
          <ul className="rd-cats">
            {[['kitchen', 'Kitchen Care'], ['floor', 'Floor Hygiene'], ['fabric', 'Fabric Care'], ['washroom', 'Washroom Care'], ['glass', 'Glass & Optics'], ['personal', 'Personal Care'], ['produce', 'Fruit & Vegetable Care']].map(([id, c]) => <li key={id}><Link href={`/products/#${id}`}>{c}</Link></li>)}
          </ul>
        </div>
      </section>

      {/* 04 · scroll-controlled science story */}
      <Science />

      {/* 05 · stain challenge */}
      <section className="band mist" id="stain-studies">
        <div className="wrap">
          <div className="band-head prose">
            <p className="rd-eyebrow">Proven through performance</p>
            <h2 data-split="words">The Stain Challenge Matrix</h2>
            <p data-reveal="up">Our formulations are evaluated through controlled cleaning studies to understand their performance against different types of everyday dirt, stains and residues. Scroll to move each photo from before to after, or drag the divide.</p>
          </div>
          <div className="compares">
            <Compare id="stain1" label="Stain test 1" />
            <Compare id="stain2" label="Stain test 2" />
          </div>
          <h3 className="rd-sub">Putting our science to test</h3>
          <div data-grow><Chart /></div>
          <ul className="cards cards-4 rd-stats" data-rise>
            {HIGHLIGHTS.map(([n, t, d]) => <li key={t} className="card pad"><strong>{n}</strong><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
          <div className="rd-approach">
            <div data-reveal="up">
              <h3>Our research approach</h3>
              <p>From ingredient selection to product evaluation, our R&amp;D process combines formulation development with systematic testing. We examine surfactant interactions, wetting, emulsification, detergency and formulation stability to understand product behaviour under defined application conditions.</p>
              <ul className="ticks">
                <li>Microbial biosurfactant and surfactant research</li>
                <li>Enzyme-assisted cleaning studies (Lipase, Protease, Amylase, Cellulase)</li>
                <li>Multi-stain detergency assessment</li>
                <li>Microscopic comparison of fabric samples</li>
              </ul>
            </div>
            <figure data-reveal="up">
              <div>
                <span><img src="/images/ppt/micro-before.webp" alt="Microscope view of a soiled fabric surface before washing" width="310" height="292" loading="lazy" />Before washing</span>
                <span><img src="/images/ppt/micro-after.webp" alt="Microscope view of the fabric weave after washing" width="310" height="292" loading="lazy" />After washing</span>
              </div>
              <figcaption>Microscopic validation: comparative fabric-surface observations</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 06 · six mechanisms, travelling sideways */}
      <section className="mechs">
        <Rail head={
          <div className="wrap mechs-head">
            <h2>Bio-Driven Mechanism</h2>
            <p>The advantages of our bio-driven mechanism. More than cleaning: a science-led approach to everyday hygiene and care.</p>
          </div>
        }>
          {ADVANTAGES.map(([t, d, art], i) => (
            <article key={t} className="mech">
              <div className="mech-art">
                <img src={`/images/rd/${MECH_PHOTOS[i][0]}.webp`} alt={MECH_PHOTOS[i][1]} width="960" height="720" loading="lazy" />
                <svg className="rd-ic" viewBox="0 0 64 64" aria-hidden="true">{art}</svg>
              </div>
              <div className="mech-text"><span aria-hidden="true">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            </article>
          ))}
        </Rail>
      </section>

      <section className="band mist rd-strains-head">
        <div className="wrap band-head prose">
          <h2>Our Bacillus research</h2>
          <p>With a focus on microbial technologies, fermentation sciences and functional ingredient development, we work to create safe, effective and sustainable products for real-world impact.</p>
          <p>By integrating modern biotechnology with practical applications, we develop novel feed additives, eco-friendly agricultural inputs and industrial biotechnologies, with testing protocols for quality and performance.</p>
        </div>
      </section>
      {STRAINS.map((s, i) => (
        <Split key={s.name} image={PHOTOS[i][0]} alt={PHOTOS[i][1]} flip={i % 2 === 1} mist={i % 2 === 1}>
          <h2><i>{s.name}</i></h2>
          <p>{s.text}</p>
          <h3 className="mt-8">Current research focus</h3>
          <ul className="ticks">{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
        </Split>
      ))}

      {/* 07 · on to the products */}
      <section className="handover">
        <div className="handover-frame" data-expand>
          <img src="/images/rd/everyday.webp" alt="A family cooking together in a bright kitchen" width="1800" height="1100" loading="lazy" data-zoom />
          <div className="handover-text">
            <h2 data-split="words">From Scientific Discovery to Everyday Solutions</h2>
            <p>Our R&amp;D brings biological science and formulation innovation together to redefine everyday cleaning, personal care and hygiene.</p>
            <Link href="/products/" className="btn">Explore Our Products</Link>
          </div>
        </div>
      </section>
      <Cinema />
    </main>
  );
}
