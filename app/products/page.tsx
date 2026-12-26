import type { Metadata } from 'next';
import Catalog from '@/components/products/Catalog';
import CleanerByNature from '@/components/products/Promise';
import Switcher from '@/components/products/Switcher';
import '@/components/products/products.css';
import '@/components/products/cards.css';
import '@/components/motion/motion.css'; // the page's gentle entrance

const title = 'Products | Synthia Biotech';
const description = 'Nineteen kitchen, floor, fabric, washroom, optic, personal and produce care products from Synthia Biotech.';
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

export default function Products() {
  return (
    <main className="page shop">
      <section className="phero">
        <div className="wrap">
          <p className="eyebrow">Our product portfolio</p>
          <h1>Science Behind Every Product. Care in Every Detail.</h1>
          <p>Nineteen products in seven categories, for kitchens, floors, fabrics, washrooms, glass, skin and fresh produce.</p>
          <a className="btn" href="#kitchen">Explore Products</a>
        </div>
      </section>

      <Switcher />

      <Catalog />

      <CleanerByNature />
    </main>
  );
}
