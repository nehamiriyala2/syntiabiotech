import type { MetadataRoute } from 'next';
import { NAV } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV.map((n) => ({ url: `https://synthiabiotech.com${n.href}` }));
}
