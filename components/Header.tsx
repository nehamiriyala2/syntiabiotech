'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/content/site';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, []);

  const links = NAV.map(({ href, label }) => {
    const active = path === href || path === href.replace(/\/$/, '');
    return (
      <li key={href}>
        <Link href={href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined}>{label}</Link>
      </li>
    );
  });

  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link href="/" aria-label="Synthia Biotech home" className="site-logo">
          <img src="/logo/synthia-logo-header-clear.webp" alt="Synthia Biotech" width={208} height={56} />
        </Link>
        <nav aria-label="Main" className="site-nav"><ul>{links}</ul></nav>
        <Link href="/contact/" className="btn site-header-cta">Get in Touch</Link>
        <button type="button" className="burger icon-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M3 7h18M3 12h18M3 17h18'} />
          </svg>
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main" className="mobile-menu" hidden={!open}>
        <ul>{links}</ul>
        <Link href="/contact/" className="btn" onClick={() => setOpen(false)}>Get in Touch</Link>
      </nav>
    </header>
  );
}
