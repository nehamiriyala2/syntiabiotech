import Link from 'next/link';
import { categoryName, type Product } from '@/content/products';

/** A product in the listing: picture, name, category, one line and the way to its own page. */
export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="pcard" id={p.slug}>
      <img src={`/images/products/card/${p.slug}.webp`} alt={`Illustrative photo for ${p.name} ${p.type}`} width="560" height="588" loading="lazy" decoding="async" />
      <p className="pcard-cat">{categoryName(p.category)}</p>
      <h3>{p.name}{p.tm && '™'}</h3>
      <p className="pcard-text">{p.tagline}</p>
      <Link href={`/products/${p.slug}/`} className="btn">Explore Product<span className="sr-only">: {p.name}</span></Link>
    </article>
  );
}
