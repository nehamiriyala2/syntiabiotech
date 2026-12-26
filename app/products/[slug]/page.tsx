import type { Metadata } from 'next';
import Link from 'next/link';
import Cinema from '@/components/motion/Cinema';
import { intro } from '@/components/products/intro';
import Stage from '@/components/products/Stage';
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

/** One product, told once: introduction, demonstration, benefits, working, information, usage. */
export default async function ProductPage({ params }: Props) {
  const p = await find(params);
  const name = `${p.name}${p.tm ? '™' : ''}`;
  const others = PRODUCTS.filter((o) => o.category === p.category && o.slug !== p.slug);
  return (
    <main className={`page shop pd pd-${p.category}`} data-gsap key={p.slug}>
      <section className="pd-intro">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="pd-crumbs">
            <Link href="/products/">Products</Link><span aria-hidden="true">/</span>
            <Link href={`/products/#${p.category}`}>{categoryName(p.category)}</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <p className="eyebrow" data-split="chars">{categoryName(p.category)}</p>
          <h1 data-split="chars">{name}</h1>
          <p className="pd-type" data-split="words">{p.type}</p>
          <p className="pd-tag" data-split="lines" data-delay="0.3">{p.tagline}</p>
          <p className="pd-lead" data-split="lines" data-delay="0.45">{intro(p.description)}</p>
        </div>
      </section>

      <section className="story" data-story aria-label={`${p.name} demonstration`}>
        <div className="story-pin">
          <div className="wrap">
            <Stage story slug={p.slug} image={p.image} alt={`Illustrative photo for ${p.name} ${p.type}`} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 data-split="words">Key benefits</h2>
          <ol className="benefits" data-rise>
            {p.highlights.map((t, i) => <li key={t}><span aria-hidden="true">0{i + 1}</span>{t}</li>)}
          </ol>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap pd-science">
          <h2 data-split="words">How it works</h2>
          <p data-split="lines">{p.science}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap pd-cols">
          <div>
            <h2 data-split="words">Product information</h2>
            <ul className="checks" data-rise>{p.info.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="pd-use">
            <h2 data-split="words">How to use</h2>
            <p data-split="lines">{p.howTo}</p>
            <Link href={`/contact/?product=${p.slug}`} className="btn">Enquire<span className="sr-only"> about {p.name}</span></Link>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <nav className="pd-next" aria-label={`Other ${categoryName(p.category)} products`}>
          <div className="wrap">
            <span>Also in {categoryName(p.category)}</span>
            {others.map((o) => <Link key={o.slug} href={`/products/${o.slug}/`}>{o.name}{o.tm && '™'} →</Link>)}
          </div>
        </nav>
      )}
      <Cinema key={p.slug} />
    </main>
  );
}
