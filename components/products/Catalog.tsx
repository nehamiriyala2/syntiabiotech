import { PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';
import ProductCard from './ProductCard';

/** All the products, category by category; the sticky bar and the header menu link to these. */
export default function Catalog() {
  return PRODUCT_CATEGORIES.map(([id, category]) => (
    <section key={id} id={id} className="pcat" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <h2 id={`${id}-title`}>{category}</h2>
        <div className="pcards">
          {PRODUCTS.filter((p) => p.category === id).map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  ));
}
