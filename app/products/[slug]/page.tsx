import type { Metadata } from 'next';
import Link from 'next/link';
import Cinema from '@/components/motion/Cinema';
import Chapter from '@/components/products/Chapter';
import CleanerByNature from '@/components/products/Promise';
import '@/components/products/products.css';
import '@/components/products/chapter.css';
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

export default async function ProductPage({ params }: Props) {
  const p = await find(params);
  const name = `${p.name}${p.tm ? '™' : ''}`;
  return (
    <main className="page shop" data-gsap>
      <nav aria-label="Breadcrumb" className="wrap pd-crumbs">
        <Link href="/products/">Products</Link><span aria-hidden="true">/</span>
        <Link href={`/products/#${p.category}`}>{categoryName(p.category)}</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{name}</span>
      </nav>

      <Chapter key={p.slug} p={p} page />

      <section className="band mist">
        <div className="wrap">
          <h2>More in {categoryName(p.category)}</h2>
          <ul className="pd-more">
            {PRODUCTS.filter((o) => o.category === p.category && o.slug !== p.slug).map((o) => <li key={o.slug}><Link href={`/products/${o.slug}/`} className="btn-alt btn">{o.name}{o.tm && '™'}</Link></li>)}
          </ul>
        </div>
      </section>

      <CleanerByNature />
      <Cinema key={p.slug} />
    </main>
  );
}
