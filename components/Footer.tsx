import Link from 'next/link';
import { CONTACT, NAV } from '@/content/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid12">
          <div className="foot">
            <img src="/logo/synthia-logo-header-clear.webp" alt="Synthia Biotech" width={208} height={56} loading="lazy" className="foot-logo" />
            <p className="mt-4">Bacillus-based biotechnology. {CONTACT.company}.</p>
          </div>
          <div className="foot">
            <h2>Pages</h2>
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </div>
            <div className="foot">
              <h2>Contact</h2>
              <address>{CONTACT.address}</address>
              {CONTACT.phones.map((p) => <a key={p} href={`tel:+91${p}`}>{p}</a>)}
              <a className="break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
            <div className="foot">
              <h2>Business hours</h2>
              {CONTACT.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}
            </div>
        </div>
        <p className="legal">© {CONTACT.company}</p>
      </div>
    </footer>
  );
}
