import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import { categoryName, type Product } from '@/content/products';

/** A product in the listing: picture, name, category, one line and the way to its own page. */
export default function ProductCard({ p, sizes = '(max-width: 560px) 100vw, 300px', delay = 0 }: { p: Product; sizes?: string; delay?: number }) {
  return (
    <article className="pcard" id={p.slug}>
      <Image src={`/images/products/card/${p.slug}.webp`} alt={`Illustrative photo for ${p.name} ${p.type}`} width={560} height={588} sizes={sizes} />
      <p className="pcard-cat">{categoryName(p.category)}</p>
      <Reveal as="h3" delay={delay}>{p.name}{p.tm && '™'}</Reveal>
      <Reveal className="pcard-text" delay={delay + 80}>{p.tagline}</Reveal>
      <Link href={`/products/${p.slug}/`} className="btn">Explore Product<span className="sr-only">: {p.name}</span></Link>
    </article>
  );
}
