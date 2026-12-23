'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/content/site';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const check = () => setScrolled(scrollY > 8);
    check();
    addEventListener('scroll', check, { passive: true });
    return () => removeEventListener('scroll', check);
  }, [path]);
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

  const dark = path.startsWith('/about'); // About keeps a dark header all the way down

  const ivory = path.startsWith('/contact'); // Contact has an ivory header

  // the header is clear over the Home video and the About hero until the page scrolls or the menu opens
  return (
    <header className="site-header" data-dark={dark ? '' : undefined} data-tone={ivory ? 'ivory' : undefined} data-over={(path === '/' || path.startsWith('/about')) && !scrolled && !open ? '' : undefined}>
      <div className="wrap site-header-row">
        <Link href="/" aria-label="Synthia Biotech home" className="site-logo">
          <img src={`/logo/synthia-logo-header${path === '/' || dark || ivory ? '-clear' : ''}.webp`} alt="Synthia Biotech" width={208} height={56} />
        </Link>
        <nav aria-label="Main" className="site-nav"><ul>{links}</ul></nav>
        <Link href="/contact/" className="btn site-header-cta">Get in Touch</Link>
        <button type="button" className="burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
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
