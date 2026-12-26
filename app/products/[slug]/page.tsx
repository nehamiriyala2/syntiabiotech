import type { Metadata } from 'next';
import Link from 'next/link';
import CleanerByNature from '@/components/products/Promise';
import '@/components/products/products.css';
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

const List = ({ items }: { items: string[] }) => <ul className="checks">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

export default async function ProductPage({ params }: Props) {
  const p = await find(params);
  const name = `${p.name}${p.tm ? '™' : ''}`;
  return (
    <main className="page">
      <section className="pd-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="pd-crumbs">
            <Link href="/products/">Products</Link><span aria-hidden="true">/</span>
            <Link href={`/products/#${p.category}`}>{categoryName(p.category)}</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <div className="split">
            <figure className="pd-photo">
              <img src={p.image} alt={`Illustrative photo for ${p.name} ${p.type}`} width="800" height="840" fetchPriority="high" />
              <figcaption>Illustrative photo, not the product packaging.</figcaption>
            </figure>
            <div>
              <p className="pd-cat">{categoryName(p.category)}</p>
              <h1>{name}</h1>
              <p className="pd-type">{p.type}</p>
              <p className="pd-tag">{p.tagline}</p>
              <p className="pd-desc">{p.description}</p>
              <Link href={`/contact/?product=${p.slug}`} className="btn">Enquire<span className="sr-only"> about {p.name}</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div data-reveal="up">
            <h2>Key benefits</h2>
            <List items={[...new Set([...p.benefits, ...p.more])]} />
          </div>
          <div data-reveal="up">
            <h2>Product information</h2>
            <List items={p.info} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap intro">
          <h2>How it works</h2>
          <p>{p.science}</p>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div data-reveal="up">
            <h2>Why choose {p.name}?</h2>
            <List items={p.why} />
          </div>
          <div data-reveal="up">
            <h2>How to use</h2>
            <p>{p.howTo}</p>
            <Link href={`/contact/?product=${p.slug}`} className="btn">Enquire<span className="sr-only"> about {p.name}</span></Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>More in {categoryName(p.category)}</h2>
          <ul className="pd-more">
            {PRODUCTS.filter((o) => o.category === p.category && o.slug !== p.slug).map((o) => <li key={o.slug}><Link href={`/products/${o.slug}/`} className="btn-alt btn">{o.name}{o.tm && '™'}</Link></li>)}
          </ul>
        </div>
      </section>

      <CleanerByNature />
    </main>
  );
}
