import { PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';
import Chapter from './Chapter';

/** All the products, category by category; the sticky bar and the header menu link to these. */
export default function Catalog() {
  let n = 0;
  return PRODUCT_CATEGORIES.map(([id, category]) => {
    const items = PRODUCTS.filter((p) => p.category === id);
    return (
      <section key={id} id={id} className="pcat" aria-labelledby={`${id}-title`}>
        <div className="pcat-head">
          <div className="wrap">
            <h2 id={`${id}-title`} data-split="chars">{category}</h2>
            <p>{items.length} {items.length === 1 ? 'product' : 'products'}</p>
            <ul>{items.map((p) => <li key={p.slug}><a href={`#${p.slug}`}>{p.name}{p.tm && '™'}</a></li>)}</ul>
          </div>
        </div>
        {items.map((p) => <Chapter key={p.slug} p={p} flip={n++ % 2 === 1} />)}
      </section>
    );
  });
}
