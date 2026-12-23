import Link from 'next/link';
import { CONTACT, NAV } from '@/content/site';

export default function Footer() {
  const link = 'inline-block py-1 transition-colors hover:text-gold-light';
  return (
    <footer className="bg-wine px-5 pb-8 pt-20 text-warm md:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <img src="/logo/synthia-logo.svg" alt="Synthia Biotech" width={180} height={135} loading="lazy" className="w-44" />
          <address className="mt-6 max-w-[24rem] not-italic leading-relaxed text-warm/80">{CONTACT.address}</address>
        </div>
        <div>
          <h2 className="font-display text-base">Contact</h2>
          <ul className="mt-4 text-warm/80">
            {CONTACT.phones.map((p) => <li key={p}><a className={link} href={`tel:+91${p}`}>{p}</a></li>)}
            <li><a className={`${link} break-all`} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a className={link} href={CONTACT.instagram} rel="noopener" target="_blank">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base">Business hours</h2>
          <dl className="mt-4 space-y-2 text-warm/80">
            {CONTACT.hours.map(([d, h]) => (
              <div key={d}><dt className="text-sm text-warm/60">{d}</dt><dd>{h}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-warm/15 pt-6 text-sm text-warm/65">
        <p>© {CONTACT.company}</p>
        <ul className="flex flex-wrap gap-5">
          {NAV.map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}
        </ul>
      </div>
    </footer>
  );
}
