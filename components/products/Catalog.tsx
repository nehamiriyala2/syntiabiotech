import Link from 'next/link';
import { PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';

/** All the products, one section for each category; the sticky bar and the header menu link to these. */
export default function Catalog() {
  return PRODUCT_CATEGORIES.map(([id, category]) => {
    const items = PRODUCTS.filter((p) => p.category === id);
    return (
      <section key={id} id={id} className="pcat" aria-labelledby={`${id}-title`}>
        <div className="pcat-head">
          <h2 id={`${id}-title`}>{category}</h2>
          <p>{items.length} products</p>
        </div>
        <ul className={`pgrid pg-${id}`}>
          {items.map((p) => (
            <li key={p.slug} className="pcard" data-reveal="up">
              <Link href={`/products/${p.slug}/`}>
                <span className="pcard-photo"><img src={p.image} alt="" width="800" height="840" loading="lazy" /></span>
                <span className="pcard-text">
                  <small>{category}</small>
                  <h3>{p.name}{p.tm && '™'}</h3>
                  <b>{p.type}</b>
                  <span>{p.tagline}</span>
                  <em>Explore product<span className="sr-only">: {p.name}</span></em>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  });
}
