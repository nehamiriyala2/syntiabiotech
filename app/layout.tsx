import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Source_Sans_3 } from 'next/font/google';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SmoothScroll from '@/components/motion/SmoothScroll';
import Reveal from '@/components/Reveal';
import { categoryHref, PRODUCT_CATEGORIES, PRODUCTS } from '@/content/products';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-source' });

const MENU = PRODUCT_CATEGORIES.map(([id, name]) => ({
  id,
  name,
  href: categoryHref(id),
  items: PRODUCTS.filter((p) => p.category === id).map((p) => ({ slug: p.slug, name: `${p.name}${p.tm ? '™' : ''}`, type: p.type })),
}));

// The address the site is served from; social preview images are built from it.
// Set SITE_URL when the domain changes.
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'https://syntiabiotech.vercel.app'),
  icons: { icon: '/logo/icon.png', apple: '/logo/icon.png' },
  openGraph: { type: 'website', siteName: 'Synthia Biotech' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <Header menu={MENU} />
        {children}
        <Footer />
        <Reveal />
        <SmoothScroll />
      </body>
    </html>
  );
}
