import Link from 'next/link';
import type { Product } from '@/content/products';
import { intro } from './intro';
import Stage from './Stage';

/** A product in the catalogue: its demonstration, a short introduction and one way through. */
export default function Row({ p, flip }: { p: Product; flip?: boolean }) {
  return (
    <article className={`row${flip ? ' flip' : ''}`} id={p.slug} data-story>
      <Stage slug={p.slug} image={p.image} alt={`Illustrative photo for ${p.name} ${p.type}`} />
      <div className="row-text">
        <h3 className="row-name" data-split="chars">{p.name}{p.tm && '™'}</h3>
        <p className="pd-type">{p.type}</p>
        <p className="pd-tag" data-split="lines">{p.tagline}</p>
        <p data-reveal="up">{intro(p.description)}</p>
        <Link href={`/products/${p.slug}/`} className="btn">Explore product<span className="sr-only">: {p.name}</span></Link>
      </div>
    </article>
  );
}
