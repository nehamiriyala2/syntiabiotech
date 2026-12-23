'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/content/site';

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  const solid = scrolled || path !== '/';

  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition-colors duration-500 ${solid ? 'bg-wine/90 backdrop-blur-md' : ''}`}>
      <div className="flex flex-col items-center gap-1 px-4 py-3 md:grid md:grid-cols-[1fr_auto_1fr] md:px-12">
        <Link href="/" aria-label="Synthia Biotech home" className="md:justify-self-start">
          <img src="/logo/synthia-logo-compact.svg" alt="Synthia Biotech" width={156} height={40} className="h-8 w-auto md:h-10" />
        </Link>
        <nav aria-label="Main">
          <ul className="flex justify-center gap-1 text-sm text-warm sm:gap-4 md:gap-8 md:text-base">
            {NAV.map(({ href, label }) => {
              const active = path === href || path === href.replace(/\/$/, '');
              return (
                <li key={href}>
                  <Link href={href} aria-current={active ? 'page' : undefined}
                    className={`block border-b px-2 py-2 transition-colors hover:text-gold-light ${active ? 'border-gold-light' : 'border-transparent'}`}>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
