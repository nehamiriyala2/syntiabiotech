import type { MetadataRoute } from 'next';
import { categoryHref, PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';
import { NAV } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...NAV.map((n) => n.href), ...PRODUCT_CATEGORIES.map(([id]) => categoryHref(id)), ...PRODUCTS.map((p) => `/products/${p.slug}/`)].map((href) => ({ url: `https://synthiabiotech.com${href}` }));
}
