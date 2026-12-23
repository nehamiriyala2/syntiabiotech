import type { Metadata, Viewport } from 'next';
import { Figtree, Unbounded } from 'next/font/google';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import './globals.css';

const unbounded = Unbounded({ subsets: ['latin'], weight: '500', variable: '--font-unbounded' });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

const title = 'Synthia Biotech | Bacillus-Based Biotechnology';
const description =
  'Synthia Biotech Private Limited develops Bacillus-based solutions for agriculture, aquaculture, animal nutrition, wastewater treatment and the food industry.';

export const metadata: Metadata = {
  metadataBase: new URL('https://synthiabiotech.com'),
  title,
  description,
  icons: { icon: '/logo/synthia-logo.svg' },
  openGraph: { title, description, type: 'website', images: ['/hero/og.jpg'] },
};

export const viewport: Viewport = { themeColor: '#16090B' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${figtree.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
