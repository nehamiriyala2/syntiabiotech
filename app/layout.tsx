import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-manrope' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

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
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
