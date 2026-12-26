import type { Metadata } from 'next';
import Link from 'next/link';
import Chart from '@/components/research/Chart';
import Compare from '@/components/research/Compare';
import Motion from '@/components/research/Motion';
import Numbers from '@/components/research/Numbers';
import Science from '@/components/research/Science';
import { Split } from '@/components/ui/blocks';
import { STRAINS } from '@/content/site';
import '@/components/research/research.css';

const title = 'R&D | Synthia Biotech';
const description = 'Microbial biotechnology, enzyme technology and advanced formulation science at Synthia Biotech: stain studies, mechanisms and Bacillus research.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

// slide 10
const EXPERTISE = [
  ['microbial', 'Bacterial colonies on a culture plate', 'Microbial Technology', 'Biosurfactants and microbial-derived functional ingredients.'],
  ['enzyme', 'A pipette filling a multi-well assay plate', 'Enzyme Technology', 'Targeted action on different organic stain residues.'],
  ['bioprocess', 'Laboratory processing equipment', 'Bioprocess Engineering', 'Biological production and process optimisation.'],
  ['formulation', 'A chemist pouring liquids into a flask', 'Formulation Science', 'Ingredient compatibility and performance evaluation.'],
];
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
  ['rd-subtilis', 'Gloved hands holding two culture plates'],
  ['rd-licheniformis', 'A row of stainless steel fermentation tanks'],
  ['rd-coagulans', 'White capsules on a table'],
  ['rd-amylo', 'Sprouting grain with its roots visible'],
];

export default function Research() {
  return (
    <main className="page rd">
      <section className="rd-hero">
        <svg className="rd-micro" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {[[90, 110, 46], [260, 470, 30], [520, 70, 22], [690, 520, 54], [880, 90, 34], [1110, 430, 42], [420, 320, 14], [1040, 190, 18]].map(([x, y, r], i) => (
            <g key={x} style={{ animationDelay: `${-i * 2.3}s` }}><circle cx={x} cy={y} r={r} /><circle cx={x + r / 4} cy={y - r / 5} r={r / 3} /></g>
          ))}
          {[[180, 270, 30], [610, 180, -20], [960, 340, 55], [350, 120, -50], [780, 300, 12]].map(([x, y, a], i) => (
            <g key={x} style={{ animationDelay: `${-i * 3.1}s` }}><rect x={x} y={y} width="54" height="18" rx="9" transform={`rotate(${a} ${x + 27} ${y + 9})`} /></g>
          ))}
        </svg>
        <div className="wrap rd-hero-grid">
          <div>
            <p className="rd-eyebrow">Research &amp; Development</p>
            <h1>Advancing Everyday Care through Biotechnology and Research</h1>
            <p>At Synthia Biotech, our R&amp;D initiatives are driven by the integration of microbial biotechnology, enzyme technology and advanced formulation science to create innovative solutions for personal care, home care and hygiene applications.</p>
          </div>
          <div className="rd-hero-photo rd-par"><img src="/images/rd/hero.webp" alt="A scientist pipetting samples into laboratory tubes" width="1100" height="880" fetchPriority="high" /></div>
        </div>
        <div className="wrap rd-hero-more">
          <p data-reveal="up">By harnessing the functional potential of microbial-derived biosurfactants, plant-based surfactants and biologically active enzymes, we develop application-oriented formulations designed to enhance cleansing efficiency, improve product functionality and support sustainable hygiene practices.</p>
          <p data-reveal="up">Our approach combines biological ingredient development, scientific formulation engineering and experimental performance evaluation to translate biotechnology into practical products for everyday use. From molecular-level mechanisms to real-world application testing, every development initiative is guided by scientific understanding, formulation compatibility and performance validation.</p>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <div className="band-head prose">
            <h2>Our Scientific Expertise</h2>
            <p>We harness microbial-derived biosurfactants, plant-based surfactants and functional enzymes to develop application-specific formulations. Our research explores their mechanisms, ingredient compatibility and potential to enhance cleansing and stain-removal performance.</p>
            <p>From ingredient development and formulation optimization to experimental validation, we evaluate our products against diverse everyday contaminants through controlled cleaning studies, microscopic observations and performance assessments.</p>
          </div>
          <ul className="cards cards-4 rd-expertise rd-stagger" data-gsap>
            {EXPERTISE.map(([img, alt, t, d]) => (
              <li key={t} className="card">
                <div className="rd-par"><img src={`/images/rd/${img}.webp`} alt={alt} width="640" height="440" loading="lazy" /></div>
                <div className="pad"><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ul>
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

      <Science />

      <section className="band mist" id="stain-studies">
        <div className="wrap">
          <div className="band-head prose">
            <p className="rd-eyebrow">Proven through performance</p>
            <h2>The Stain Challenge Matrix</h2>
            <p>Our formulations are evaluated through controlled cleaning studies to understand their performance against different types of everyday dirt, stains and residues.</p>
          </div>
          <div className="compares">
            <Compare id="stain1" label="Stain test 1" />
            <Compare id="stain2" label="Stain test 2" />
          </div>
          <h3 className="rd-sub">Putting our science to test</h3>
          <Chart />
          <ul className="cards cards-4 rd-stats rd-stagger" data-gsap>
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

      <section className="band">
        <div className="wrap">
          <div className="band-head prose">
            <h2>Bio-Driven Mechanism</h2>
            <p>The advantages of our bio-driven mechanism. More than cleaning: a science-led approach to everyday hygiene and care.</p>
          </div>
          <ul className="cards cards-3 rd-stats rd-stagger" data-gsap>
            {ADVANTAGES.map(([t, d, art]) => (
              <li key={t} className="card pad lift"><svg className="rd-ic" viewBox="0 0 64 64" aria-hidden="true">{art}</svg><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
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

      <section className="rd-cta">
        <div className="wrap" data-reveal="up">
          <h2>Science That Shapes Better Everyday Care</h2>
          <p>Our R&amp;D brings biological science and formulation innovation together to redefine everyday cleaning, personal care and hygiene.</p>
          <Link href="/products/" className="btn">Explore Our Products</Link>
        </div>
      </section>
      <Motion />
    </main>
  );
}
