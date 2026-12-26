import Link from 'next/link';
import { categoryName, type Product } from '@/content/products';
import Stage from './Stage';

const List = ({ items }: { items: string[] }) => <ul className="checks" data-rise>{items.map((t) => <li key={t}>{t}</li>)}</ul>;

/** One product told in full: its picture stays in view while the text moves beside it. */
export default function Chapter({ p, flip, page }: { p: Product; flip?: boolean; page?: boolean }) {
  const name = `${p.name}${p.tm ? '™' : ''}`;
  const Name = page ? 'h1' : 'h3';
  const Head = page ? 'h2' : 'h4';
  return (
    <article className={`chapter${flip ? ' flip' : ''}`} id={page ? undefined : p.slug}>
      <div className="chapter-visual">
        <Stage slug={p.slug} image={p.image} alt={`Illustrative photo for ${p.name} ${p.type}`} eager={page} />
      </div>
      <div className="chapter-text">
        <section className="chapter-open">
          <p className="pd-cat">{categoryName(p.category)}</p>
          <Name className="chapter-name" data-split="chars">{name}</Name>
          <p className="pd-type">{p.type}</p>
          <p className="pd-tag" data-split="lines">{p.tagline}</p>
          <p data-reveal="up">{p.description}</p>
        </section>
        <section>
          <Head>Key benefits</Head>
          <List items={[...new Set([...p.benefits, ...p.more])]} />
        </section>
        <section>
          <Head>How it works</Head>
          <p data-split="lines">{p.science}</p>
          <Head>Why choose {p.name}?</Head>
          <List items={p.why} />
        </section>
        <section>
          <Head>Product information</Head>
          <List items={p.info} />
          <Head>How to use</Head>
          <p data-reveal="up">{p.howTo}</p>
          <div className="btns">
            <Link href={`/contact/?product=${p.slug}`} className="btn">Enquire<span className="sr-only"> about {p.name}</span></Link>
            {!page && <Link href={`/products/${p.slug}/`} className="btn btn-alt">Product page<span className="sr-only">: {p.name}</span></Link>}
          </div>
        </section>
      </div>
    </article>
  );
}
