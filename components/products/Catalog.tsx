import { PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';
import Row from './Row';

/** All the products, category by category; the sticky bar and the header menu link to these. */
export default function Catalog() {
  let n = 0;
  return PRODUCT_CATEGORIES.map(([id, category]) => (
    <section key={id} id={id} className="pcat" aria-labelledby={`${id}-title`}>
      <div className="wrap pcat-head">
        <h2 id={`${id}-title`} data-split="words">{category}</h2>
      </div>
      {PRODUCTS.filter((p) => p.category === id).map((p) => <Row key={p.slug} p={p} flip={n++ % 2 === 1} />)}
    </section>
  ));
}
