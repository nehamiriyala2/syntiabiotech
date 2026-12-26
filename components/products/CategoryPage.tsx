import Link from 'next/link';
import { categoryName, PRODUCTS } from '@/content/products';
import ProductCard from './ProductCard';
import Switcher from './Switcher';
import './cards.css';

/** One category: its own products only, as the same cards the full listing uses. */
export default function CategoryPage({ id }: { id: string }) {
  const name = categoryName(id);
  const products = PRODUCTS.filter((p) => p.category === id);
  return (
    <main className="page shop">
      <section className="phero">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="pcat-crumbs">
            <Link href="/products/">Products</Link><span aria-hidden="true">/</span><span aria-current="page">{name}</span>
          </nav>
          <h1>{name}</h1>
          <p>{products.length} products from Synthia Biotech.</p>
        </div>
      </section>

      <Switcher current={id} />

      <section className="pcat" aria-labelledby="category-products">
        <div className="wrap">
          <h2 id="category-products" className="sr-only">{name} products</h2>
          <div className="pcards few">
            {products.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
