import type { Metadata } from 'next';
import Catalog from '@/components/products/Catalog';
import Reveal from '@/components/products/Reveal';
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
          <Reveal className="eyebrow">Our product portfolio</Reveal>
          <Reveal as="h1" delay={90}>Science Behind Every Product. Care in Every Detail.</Reveal>
          <Reveal delay={180}>Nineteen products in seven categories, for kitchens, floors, fabrics, washrooms, glass, skin and fresh produce.</Reveal>
          <a className="btn" href="#kitchen">Explore Products</a>
        </div>
      </section>

      <Switcher />

      <Catalog />

      <CleanerByNature />
    </main>
  );
}
