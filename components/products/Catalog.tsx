import { PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';
import ProductCard from './ProductCard';
import Reveal from './Reveal';

/** All the products, category by category; the sticky bar and the header menu link to these. */
export default function Catalog() {
  return PRODUCT_CATEGORIES.map(([id, category]) => {
    const products = PRODUCTS.filter((p) => p.category === id);
    // two fill the row between them; three and six sit three to a row
    const [layout, width] = products.length === 2 ? ['two', '600px'] : ['three', '400px'];
    return (
    <section key={id} id={id} className="pcat" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <Reveal as="h2" id={`${id}-title`}>{category}</Reveal>
        <div className={`pcards ${layout}`}>
          {products.map((p, i) => <ProductCard key={p.slug} p={p} sizes={`(max-width: 560px) 100vw, ${width}`} delay={(i % 3) * 90} />)}
        </div>
      </div>
    </section>
    );
  });
}
