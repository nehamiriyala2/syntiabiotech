import type { Metadata } from 'next';
import Catalog from '@/components/products/Catalog';
import CleanerByNature from '@/components/products/Promise';
import Switcher from '@/components/products/Switcher';
import Cinema from '@/components/motion/Cinema';
import '@/components/products/products.css';
import '@/components/products/pages.css';

const title = 'Products | Synthia Biotech';
const description = 'Nineteen kitchen, floor, fabric, washroom, optic, personal and produce care products from Synthia Biotech.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

// one product from five different categories
const COLLECTION = [
  ['elite-1', 'A rounded amber perfume bottle on satin'],
  ['vegiwash', 'Leafy greens being washed in a bowl'],
  ['degaclean', 'A spray bottle and cloth over a kitchen counter'],
  ['dermasoft', 'A swipe of white cream'],
  ['mirrorshine', 'Round mirrors above a washstand'],
];

export default function Products() {
  return (
    <main className="page shop" data-gsap>
      <section className="phero">
        <div className="wrap phero-grid">
          <div>
            <p className="eyebrow">Our product portfolio</p>
            <h1 data-split="words">Science Behind Every Product. Care in Every Detail.</h1>
            <p data-split="lines" data-delay="0.6">Nineteen products in seven categories, for kitchens, floors, fabrics, washrooms, glass, skin and fresh produce.</p>
            <a className="btn" href="#kitchen">Explore Products</a>
          </div>
          <div className="collection">
            {COLLECTION.map(([slug, alt], i) => (
              <figure key={slug} data-clip={['up', 'left', 'right'][i % 3]}>
                <img src={`/images/products/${slug}.webp`} alt={alt} width="1200" height="1260" data-drift={i % 2 ? 6 : -6} fetchPriority={i < 2 ? 'high' : undefined} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Switcher />

      <Catalog />

      <CleanerByNature />
      <Cinema />
    </main>
  );
}
