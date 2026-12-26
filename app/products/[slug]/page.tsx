import type { Metadata } from 'next';
import CategoryPage from '@/components/products/CategoryPage';
import ProductDetail from '@/components/products/ProductDetail';
import '@/components/products/products.css';
import '@/components/products/pages.css';
import '@/components/motion/motion.css';
import { categoryName, categorySlug, PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';

export const dynamicParams = false;
// this address holds both the seven category pages and the product pages
export const generateStaticParams = () => [...PRODUCT_CATEGORIES.map(([id]) => categorySlug(id)), ...PRODUCTS.map((p) => p.slug)].map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return { category: PRODUCT_CATEGORIES.find(([id]) => categorySlug(id) === slug)?.[0], product: PRODUCTS.find((p) => p.slug === slug)! };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product: p } = await find(params);
  const title = category ? `${categoryName(category)} | Synthia Biotech` : `${p.name} ${p.type} | Synthia Biotech`;
  const description = category ? `${categoryName(category)} products from Synthia Biotech.` : p.tagline;
  return { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };
}

export default async function ProductPage({ params }: Props) {
  const { category, product: p } = await find(params);
  return category ? <CategoryPage key={category} id={category} /> : <ProductDetail key={p.slug} p={p} />;
}
