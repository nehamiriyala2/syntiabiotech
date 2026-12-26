import Link from 'next/link';
import type { Product } from '@/content/products';
import { intro } from './intro';
import Film from '@/components/films/Film';
import { filmStages } from '@/components/films/films';

/** A product in the catalogue: its demonstration, a short introduction and one way through. */
export default function Row({ p, flip }: { p: Product; flip?: boolean }) {
  return (
    <article className={`row${flip ? ' flip' : ''}`} id={p.slug} data-story>
      <Film slug={p.slug} name={p.name} stages={filmStages(p.slug)} />
      <div className="row-text">
        <h3 className="row-name">{p.name}{p.tm && '™'}</h3>
        <p className="pd-type">{p.type}</p>
        <p className="pd-tag">{p.tagline}</p>
        <p>{intro(p.description)}</p>
        <Link href={`/products/${p.slug}/`} className="btn">Explore product<span className="sr-only">: {p.name}</span></Link>
      </div>
    </article>
  );
}
