import type { Metadata } from 'next';
import Link from 'next/link';
import Cinema from '@/components/motion/Cinema';
import { DETAIL_ALT } from '@/components/products/detailPhotos';
import Points from '@/components/products/Points';
import { intro } from '@/components/products/intro';
import Film from '@/components/films/Film';
import { filmStages } from '@/components/films/films';
import '@/components/products/products.css';
import '@/components/products/pages.css';
import { categoryName, PRODUCTS } from '@/content/products';

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return PRODUCTS.find((p) => p.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  const title = `${p.name} ${p.type} | Synthia Biotech`;
  return { title, description: p.tagline, openGraph: { title, description: p.tagline, images: ['/images/og.jpg'] } };
}

// a "why" that only repeats a benefit (most of its words are in one) is not shown again
const words = (t: string) => new Set(t.toLowerCase().match(/[a-z]{4,}/g));
const repeats = (t: string, said: string[]) => {
  const mine = [...words(t)];
  return said.some((o) => { const theirs = words(o); return mine.filter((w) => theirs.has(w)).length >= mine.length * 0.7; });
};

/** One product, told once: introduction, demonstration, benefits, working, information, usage. */
export default async function ProductPage({ params }: Props) {
  const p = await find(params);
  const name = `${p.name}${p.tm ? '™' : ''}`;
  const others = PRODUCTS.filter((o) => o.category === p.category && o.slug !== p.slug);
  // the rest of the category first, then the products that follow in the catalogue
  const at = PRODUCTS.indexOf(p);
  const after = [...PRODUCTS.slice(at + 1), ...PRODUCTS.slice(0, at)].filter((o) => o.category !== p.category);
  const related = [...others, ...after].slice(0, 3);
  return (
    <main className={`page shop pd pd-${p.category}`} data-gsap key={p.slug}>
      <section className="pd-intro">
        <div className="wrap pd-hero">
          <div>
          <nav aria-label="Breadcrumb" className="pd-crumbs">
            <Link href="/products/">Products</Link><span aria-hidden="true">/</span>
            <Link href={`/products/#${p.category}`}>{categoryName(p.category)}</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <p className="eyebrow">{categoryName(p.category)}</p>
          <h1>{name}</h1>
          <p className="pd-type">{p.type}</p>
          <p className="pd-tag">{p.tagline}</p>
          <p className="pd-lead">{intro(p.description)}</p>
          </div>
          <figure className="pd-photo">
            <img src={p.image} alt={`Illustrative photo for ${p.name} ${p.type}`} width="1200" height="1260" fetchPriority="high" />
            <figcaption>Illustrative photo</figcaption>
          </figure>
        </div>
      </section>

      <section className="story" data-story style={{ height: `${100 + filmStages(p.slug).length * 65}vh` }} aria-label={`${p.name} demonstration`}>
        <div className="story-pin">
          <div className="wrap">
            <Film story slug={p.slug} name={p.name} stages={filmStages(p.slug)} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap pd-science">
          <h2>Key benefits</h2>
          <Points items={p.highlights} icon="benefit" />
        </div>
      </section>

      <section className="band mist">
        <div className="wrap pd-science">
          <div className="side-photo-wrap">
            <h2>How it works</h2>
            <figure className="side-photo">
              <img src={`/images/detail/${p.slug}.webp`} alt={DETAIL_ALT[p.slug]} width="960" height="720" loading="lazy" />
              <figcaption>Illustrative photo</figcaption>
            </figure>
          </div>
          {/* the same text, one sentence to a point */}
          <Points items={p.science.split(/(?<=\.)\s+(?=[A-Z])/)} icon="step" />
        </div>
      </section>

      <section className="band">
        <div className="wrap pd-science">
          <h2>Why choose {name}</h2>
          <Points items={p.why.filter((t) => !repeats(t, p.highlights))} icon="why" />
        </div>
      </section>

      <section className="band">
        <div className="wrap pd-cols">
          <div>
            <h2>Product information</h2>
            <ul className="checks">{p.info.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="pd-use">
            <h2>How to use</h2>
            <p>{p.howTo}</p>
          </div>
        </div>
      </section>

      <section className="pd-close" aria-label={`${p.name}, in closing`}>
        <img src={`/video/${p.slug}-${filmStages(p.slug).length}.webp`} alt="" width="960" height="540" loading="lazy" />
        <div className="wrap">
          <p className="pd-close-name">{name}</p>
          <Link href={`/contact/?product=${p.slug}`} className="btn">Enquire<span className="sr-only"> about {p.name}</span></Link>
        </div>
      </section>

      <nav className="pd-related" aria-label="Related products">
        <div className="wrap">
          <p className="eyebrow">{others.length >= related.length ? `More in ${categoryName(p.category)}` : 'Related products'}</p>
          <ul>
            {related.map((o) => (
              <li key={o.slug}>
                <Link href={`/products/${o.slug}/`}>
                  <img src={o.image} alt="" width="1200" height="1260" loading="lazy" />
                  <b>{o.name}{o.tm && '™'}</b>
                  <span>{o.type}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <Cinema key={p.slug} />
    </main>
  );
}
