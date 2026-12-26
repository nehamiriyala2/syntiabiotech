import type { Metadata } from 'next';
import Link from 'next/link';
import Chart from '@/components/research/Chart';
import Compare from '@/components/research/Compare';
import Rail from '@/components/research/Rail';
import Cinema from '@/components/motion/Cinema';
import Particles from '@/components/motion/Particles';
import Numbers from '@/components/research/Numbers';
import Science from '@/components/research/Science';
import Micelle from '@/components/research/Micelle';
import { Split } from '@/components/ui/blocks';
import { ENZYME_INTRO, ENZYME_USES, WASTEWATER } from '@/content/applications';
import { categoryHref } from '@/content/products';
import { CATEGORIES, STRAINS } from '@/content/site';
import '@/components/research/research.css';
import '@/components/research/cinema.css';
import '@/components/products/products.css';

const title = 'R&D | Synthia Biotech';
const description = 'Microbial biotechnology, enzyme technology and advanced formulation science at Synthia Biotech: stain studies, mechanisms and Bacillus research.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

// slide 10: the four technologies, each told in its own layout
const TECH = {
  microbial: {
    title: 'Microbial Technology',
    lead: 'Microorganisms as a source of functional ingredients.',
    text: 'We study microorganisms and what they produce, from functional ingredients for formulations to the Bacillus strains set out in our Bacillus Biotechnology section.',
    notes: ['Microbial strains', 'Functional ingredients', 'Bacillus research'],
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

const Notes = ({ items }: { items: string[] }) => <ul className="tech-notes">{items.map((n) => <li key={n}>{n}</li>)}</ul>;

// slide 14
const HIGHLIGHTS = [
  ['10+', 'Stain Types Tested', 'Evaluated against diverse everyday stains.'],
  ['Up to 95%', 'Cleaning Efficiency', 'Maximum measured stain-removal efficiency. It is not a guaranteed result for every stain or product.'],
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

const CATEGORY_ALT: Record<string, string> = {
  probiotics: 'Chicks feeding on grass',
  'bio-inputs': 'A hand lifting dark, rich soil',
  aquaculture: 'Two shrimp under water',
  enzymes: 'A gloved hand holding a laboratory beaker',
};

// one photo per mechanism, in the order of ADVANTAGES
const MECH_PHOTOS = [
  ['wetting', 'Rings spreading over still water'],
  ['emulsify', 'Droplets of oil suspended in liquid'],
  ['enzymatic', 'A ball-and-stick model of a molecule'],
  ['dispersion', 'Foam and bubbles against a dark ground'],
  ['application', 'Sample vials filled with liquid in a row'],
  ['stability', 'A rack of capped sample tubes'],
];

export default function Research() {
  return (
    <main className="page rd" data-gsap>
      {/* 01 · opening: words on one side, the laboratory on the other */}
      <section className="rhero">
        <div className="wrap rhero-grid">
          <div>
            <p className="rd-eyebrow">Research &amp; Development</p>
            <h1>Engineering Biology. Advancing Everyday Care.</h1>
            <p className="rhero-sub">Microbial biotechnology, enzyme technology and advanced formulation science, for personal care, home care and hygiene.</p>
            <a className="btn" href="#introduction">Explore Research</a>
          </div>
          <div className="rhero-visual">
            <div className="rhero-photo"><img src="/images/rd/hero-research.webp" alt="A researcher holding a petri dish and a plant sample up to the light" width="1100" height="1375" fetchPriority="high" data-zoom /></div>
            <Particles />
            <ul>
              <li>Microbes</li>
              <li>Enzymes</li>
              <li>Formulations</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 02 · introduction, split screen */}
      <section className="intro-x" id="introduction">
        <div className="wrap intro-x-grid">
          <div className="intro-x-copy">
            <h2>Biology, turned into everyday products</h2>
            <p>At Synthia Biotech, our R&amp;D initiatives are driven by the integration of microbial biotechnology, enzyme technology and advanced formulation science to create innovative solutions for personal care, home care and hygiene applications.</p>
            <p>By harnessing the functional potential of microbial-derived biosurfactants, plant-based surfactants and biologically active enzymes, we develop application-oriented formulations designed to enhance cleansing efficiency, improve product functionality and support sustainable hygiene practices.</p>
            <p>Our approach combines biological ingredient development, scientific formulation engineering and experimental performance evaluation to translate biotechnology into practical products for everyday use. From molecular-level mechanisms to real-world application testing, every development initiative is guided by scientific understanding, formulation compatibility and performance validation.</p>
          </div>
          <div className="intro-x-photo"><img src="/images/rd/hero.webp" alt="A scientist pipetting samples into laboratory tubes" width="1100" height="880" loading="lazy" /></div>
        </div>
      </section>

      {/* 03 · four technologies, four layouts */}
      <section className="tech tech-microbial">
        <div className="wrap tech-intro">
          <p className="rd-eyebrow">Our scientific expertise</p>
          <h2>The science behind every formulation</h2>
        </div>
        <div className="wrap tech-row">
          <figure className="tech-photo"><img src="/images/rd/microbial.webp" alt={TECH.microbial.alt} width="640" height="440" loading="lazy" /></figure>
          <div className="tech-copy">
            <h3>{TECH.microbial.title}</h3>
            <p className="tech-lead">{TECH.microbial.lead}</p>
            <p>{TECH.microbial.text}</p>
            <Notes items={TECH.microbial.notes} />
          </div>
        </div>
      </section>

      <section className="tech mist">
        <div className="wrap tech-row flip">
          <figure className="tech-figure">
            <div className="tech-photo"><img src="/images/rd/enzyme.webp" alt={TECH.enzyme.alt} width="640" height="440" loading="lazy" /></div>
          </figure>
          <div className="tech-copy">
            <h3>{TECH.enzyme.title}</h3>
            <p className="tech-lead">{TECH.enzyme.lead}</p>
            <p>{TECH.enzyme.text}</p>
          </div>
        </div>
      </section>

      <section className="tech bio" id="biosurfactants">
        <div className="wrap tech-row">
          <Micelle />
          <div className="tech-copy">
            <h3>Biosurfactant Research</h3>
            <p className="tech-lead">Surface-active compounds that microorganisms produce.</p>
            <p>We harness microbial-derived biosurfactants alongside plant-based surfactants, and study how they can contribute to surface activity and emulsification in cleaning and care formulations.</p>
            <Notes items={['Microbial biosurfactants', 'Plant-based surfactants', 'Surface activity', 'Emulsification']} />
          </div>
        </div>
      </section>

      <section className="tech-full">
        <div className="tech-bg"><img src="/images/rd/bioprocess.webp" alt={TECH.bioprocess.alt} width="1800" height="1100" loading="lazy" data-zoom /></div>
        <div className="wrap">
          <div className="tech-card">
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
            <div className="tech-round"><img src="/images/rd/formulation.webp" alt={TECH.formulation.alt} width="640" height="440" loading="lazy" /></div>
            <svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="178" /><circle cx="200" cy="200" r="196" /></svg>
          </div>
          <div className="tech-copy">
            <h3>{TECH.formulation.title}</h3>
            <p className="tech-lead">{TECH.formulation.lead}</p>
            <p>{TECH.formulation.text}</p>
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
            {[['kitchen', 'Kitchen Care'], ['floor', 'Floor Hygiene'], ['fabric', 'Fabric Care'], ['washroom', 'Washroom Care'], ['glass', 'Glass & Optics'], ['personal', 'Personal Care'], ['produce', 'Fruit & Vegetable Care']].map(([id, c]) => <li key={id}><Link href={categoryHref(id)}>{c}</Link></li>)}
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
            <h2>The Stain Challenge Matrix</h2>
            <p>Our formulations are evaluated through controlled cleaning studies to understand their performance against different types of everyday dirt, stains and residues. Scroll to move each photo from before to after, or drag the divide.</p>
          </div>
          <div className="compares">
            <Compare id="stain1" label="Stain test 1" />
            <Compare id="stain2" label="Stain test 2" />
          </div>
          <h3 className="rd-sub">Putting our science to test</h3>
          {/* the figures on the left, the chart they come from on the right */}
          <div className="results">
            <div data-grow><Chart /></div>
            <ul className="cards cards-4 rd-stats">
              {HIGHLIGHTS.map(([n, t, d]) => <li key={t} className="card pad"><strong>{n}</strong><h3>{t}</h3><p>{d}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* testing and validation */}
      <section className="band" id="validation">
        <div className="wrap">
          <div className="band-head prose">
            <p className="rd-eyebrow">How we check our work</p>
            <h2>Scientific Testing &amp; Validation</h2>
            <p>From ingredient selection to product evaluation, our R&amp;D process combines formulation development with systematic testing under defined application conditions.</p>
          </div>
          <ol className="levels">
            <li><span>01</span><h3>Visual assessment</h3><p>Fabric and surfaces compared before and after washing.</p></li>
            <li><span>02</span><h3>Microscopic assessment</h3><p>Comparative observation of fabric samples at high magnification.</p></li>
            <li><span>03</span><h3>Quantitative assessment</h3><p>Stain-removal efficiency measured in multi-stain detergency studies.</p></li>
          </ol>
          <div className="rd-approach">
            <div>
              <h3>Our research approach</h3>
              <ul className="ticks">
                <li>Surfactant interaction, wetting, emulsification and detergency studies</li>
                <li>Formulation stability studies</li>
                <li>Enzyme-assisted cleaning studies (Lipase, Protease, Amylase, Cellulase)</li>
                <li>Multi-stain detergency assessment</li>
                <li>Microscopic comparison of fabric samples</li>
              </ul>
            </div>
            <figure>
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

      {/* Bacillus Biotechnology: its own section, apart from the product catalogue */}
      <div id="bacillus" className="bac">
        <div className="bac-head">
          <div className="wrap">
            <p className="rd-eyebrow">A separate field of work</p>
            <h2>Bacillus Biotechnology</h2>
            <p>With a focus on microbial technologies, fermentation sciences and functional ingredient development, we work to create safe, effective and sustainable products for real-world impact.</p>
            <p>By integrating modern biotechnology with practical applications, we develop novel feed additives, eco-friendly agricultural inputs and industrial biotechnologies, with testing protocols for quality and performance.</p>
            <nav aria-label="Bacillus Biotechnology">
              <ul>
                {[['strains', 'Strains'], ...CATEGORIES.map((c) => [c.id, c.name]), ['enzyme-applications', 'Enzyme applications'], ['wastewater', 'Wastewater treatment']].map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}
              </ul>
            </nav>
          </div>
        </div>

        <div id="strains">
          {STRAINS.map((s, i) => (
            <Split key={s.name} image={PHOTOS[i][0]} alt={PHOTOS[i][1]} flip={i % 2 === 1} mist={i % 2 === 1}>
              <h3><i>{s.name}</i></h3>
              <p>{s.text}</p>
              <h4>Current research focus</h4>
              <ul className="ticks">{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
            </Split>
          ))}
        </div>

        <div className="wrap bac-sub">
          <h2>Bacillus-based solutions</h2>
          <p>High-performance microbial solutions developed to address critical challenges in multiple industries.</p>
        </div>
        {CATEGORIES.map((c, i) => (
          <Split key={c.id} id={c.id} image={`cat-${c.id}`} alt={CATEGORY_ALT[c.id]} flip={i % 2 === 1} mist={i % 2 === 1}>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
            <dl className="uses">
              {c.uses.map((u) => <div key={u.title}><dt>{u.title}</dt><dd>{u.text}</dd></div>)}
            </dl>
            <Link href={`/contact/?category=${c.id}`} className="btn">Enquire<span className="sr-only"> about {c.name}</span></Link>
          </Split>
        ))}

        <section id="enzyme-applications" className="band">
          <div className="wrap">
            <div className="side">
            <div className="band-head prose">
              <h2>Where Bacillus enzymes are used</h2>
              {ENZYME_INTRO.map((p) => <p key={p}>{p}</p>)}
            </div>
              <figure className="side-photo">
                <img src="/images/detail/rd-enzymes.webp" alt="Risen bread dough on a floured board" width="960" height="720" loading="lazy" />
                <figcaption>Illustrative photo</figcaption>
              </figure>
            </div>
            <div className="cards cards-4">
              {ENZYME_USES.map(([t, d]) => <article key={t} className="card pad lift"><h3>{t}</h3><p>{d}</p></article>)}
            </div>
          </div>
        </section>

        <section id="wastewater" className="band mist">
          <div className="wrap">
            <div className="side">
            <div className="band-head prose">
              <h2>Bacillus in wastewater treatment</h2>
              <p>Bacillus strains degrade organic waste, fats and oils, aiding efficient wastewater purification. They also help neutralize toxins and odors.</p>
            </div>
              <figure className="side-photo">
                <img src="/images/detail/rd-wastewater.webp" alt="Round settling tanks of a wastewater treatment plant seen from above" width="960" height="720" loading="lazy" />
                <figcaption>Illustrative photo</figcaption>
              </figure>
            </div>
            <div className="cards cards-3">
              {WASTEWATER.map(([t, d]) => <article key={t} className="card pad lift"><h3>{t}</h3><p>{d}</p></article>)}
            </div>
          </div>
        </section>
      </div>

      {/* 07 · on to the products */}
      <section className="handover">
        <div className="handover-frame" data-expand>
          <img src="/images/rd/everyday.webp" alt="A family cooking together in a bright kitchen" width="1800" height="1100" loading="lazy" data-zoom />
          <div className="handover-text">
            <h2>From Scientific Discovery to Everyday Solutions</h2>
            <p>Our R&amp;D brings biological science and formulation innovation together to redefine everyday cleaning, personal care and hygiene.</p>
            <Link href="/products/" className="btn">Explore Our Products</Link>
          </div>
        </div>
      </section>
      <Cinema />
    </main>
  );
}
