'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FocusEvent, KeyboardEvent as ReactKeys, PointerEvent, useEffect, useRef, useState } from 'react';
import { NAV } from '@/content/site';
import './megamenu.css';

export type MenuCategory = { id: string; name: string; items: { slug: string; name: string; type: string }[] };

// the three product columns beside the introduction
const COLUMNS = [
  { label: 'Home care', ids: ['kitchen', 'floor', 'fabric'] },
  { label: 'Hygiene and produce', ids: ['washroom', 'glass', 'produce'] },
  { label: 'Body and fragrance', ids: ['personal'] },
];
const PRODUCTS_HREF = '/products/';

const Chevron = () => (
  <svg className="chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);

export default function Header({ menu }: { menu: MenuCategory[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // mega menu: opened by hovering (closes when the pointer leaves) or by clicking (stays until dismissed)
  const [mega, setMega] = useState<'' | 'hover' | 'click'>('');
  const [sub, setSub] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const keep = () => clearTimeout(timer.current);
  const closeAll = () => { keep(); setOpen(false); setMega(''); setSub(false); };
  const leave = (e: PointerEvent) => {
    keep();
    if (e.pointerType === 'mouse') timer.current = setTimeout(() => setMega((m) => (m === 'hover' ? '' : m)), 220);
  };

  useEffect(closeAll, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (panel.current?.contains(document.activeElement)) trigger.current?.focus();
      closeAll();
    };
    const outside = (e: Event) => { if (!header.current?.contains(e.target as Node)) closeAll(); };
    addEventListener('keydown', key);
    addEventListener('pointerdown', outside);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', outside); keep(); };
  }, []);

  const blur = (e: FocusEvent) => { if (e.relatedTarget && !header.current?.contains(e.relatedTarget as Node)) setMega(''); };
  // the panel comes after the whole bar in the page, so Tab is sent into it from its button
  const tabIn = (e: ReactKeys) => {
    if (e.key !== 'Tab' || e.shiftKey || !mega) return;
    e.preventDefault();
    panel.current?.querySelector('a')?.focus();
  };

  const isActive = (href: string) => path === href || path === href.replace(/\/$/, '') || (href === PRODUCTS_HREF && path.startsWith(PRODUCTS_HREF));
  const link = (href: string, label: string) => (
    <li key={href} onPointerEnter={() => setMega((m) => (m === 'hover' ? '' : m))}>
      <Link href={href} onClick={closeAll} aria-current={isActive(href) ? 'page' : undefined}>{label}</Link>
    </li>
  );

  return (
    <header className="site-header" ref={header} data-mega={mega ? '' : undefined} onPointerLeave={leave} onPointerEnter={keep} onBlur={blur}>
      <div className="wrap site-header-row">
        <Link href="/" aria-label="Synthia Biotech home" className="site-logo" onClick={closeAll}>
          <img src="/logo/synthia-logo-header-clear.webp" alt="Synthia Biotech" width={208} height={56} />
        </Link>
        <nav aria-label="Main" className="site-nav">
          <ul>
            {NAV.map(({ href, label }) => href !== PRODUCTS_HREF ? link(href, label) : (
              <li key={href}>
                <button ref={trigger} type="button" className="mega-trigger" aria-expanded={!!mega} aria-controls="products-menu" aria-current={isActive(href) ? 'page' : undefined}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') { keep(); setMega((m) => m || 'hover'); } }}
                  onClick={() => setMega((m) => (m === 'click' ? '' : 'click'))} onKeyDown={tabIn}>
                  {label}<Chevron />
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/contact/" className="btn site-header-cta" onClick={closeAll} onPointerEnter={() => setMega((m) => (m === 'hover' ? '' : m))}>Get in Touch</Link>
        <button type="button" className="burger icon-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => { setOpen(!open); setSub(false); }}>
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M3 7h18M3 12h18M3 17h18'} />
          </svg>
        </button>
      </div>

      <div id="products-menu" data-lenis-prevent ref={panel} className={`mega${mega ? ' on' : ''}`}>
        <div className="wrap mega-grid">
          <div className="mega-col mega-intro">
            <p className="mega-label">Products</p>
            <p className="mega-title">Explore Products</p>
            <p>19 products in 7 categories, for kitchens, homes, laundry, personal care and fresh produce.</p>
            <Link href={PRODUCTS_HREF} className="btn-alt btn" onClick={closeAll}>View All Products</Link>
            <Link href="/r-and-d/#bacillus" className="mega-extra" onClick={closeAll}>Bacillus Biotechnology</Link>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.label} className="mega-col">
              <p className="mega-label">{col.label}</p>
              {col.ids.map((id) => {
                const c = menu.find((m) => m.id === id)!;
                return (
                  <div key={id} className="mega-group">
                    <Link href={`/products/#${id}`} className="mega-cat" onClick={closeAll}>{c.name}</Link>
                    <ul>
                      {c.items.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}/`} onClick={closeAll} aria-current={isActive(`/products/${p.slug}/`) ? 'page' : undefined}>
                            <b>{p.name}</b><span>{p.type}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <nav id="mobile-menu" data-lenis-prevent aria-label="Main" className="mobile-menu" hidden={!open}>
        <ul>
          {NAV.map(({ href, label }) => href !== PRODUCTS_HREF ? link(href, label) : (
            <li key={href}>
              <button type="button" className="acc-main" aria-expanded={sub} aria-controls="mobile-products" aria-current={isActive(href) ? 'page' : undefined} onClick={() => setSub(!sub)}>
                {label}<Chevron />
              </button>
              <div id="mobile-products" className="acc" hidden={!sub}>
                <Link href={PRODUCTS_HREF} className="acc-all" onClick={closeAll}>View All Products</Link>
                {menu.map((c) => (
                  <details key={c.id} name="mobile-category">
                    <summary>{c.name}<Chevron /></summary>
                    <Link href={`/products/#${c.id}`} className="acc-all" onClick={closeAll}>All {c.name}</Link>
                    {c.items.map((p) => <Link key={p.slug} href={`/products/${p.slug}/`} onClick={closeAll}><b>{p.name}</b><span>{p.type}</span></Link>)}
                  </details>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <Link href="/contact/" className="btn" onClick={closeAll}>Get in Touch</Link>
      </nav>
    </header>
  );
}
