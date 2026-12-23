import type { Metadata } from 'next';
import Form from '@/components/contact/Form';
import { CONTACT } from '@/content/site';

const title = 'Contact | Synthia Biotech';
const description = `Contact Synthia Biotech, Hyderabad. Phone ${CONTACT.phones.join(' or ')}.`;
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/hero/og.jpg'] } };

export default function Contact() {
  const h = 'text-sm uppercase tracking-[0.18em] text-gold-light';
  const link = 'inline-block py-1 font-display text-xl hover:text-gold-light';
  return (
    <main className="grid bg-warm md:min-h-svh md:grid-cols-[2fr_3fr]">
      <section className="bg-wine px-5 pb-16 pt-36 text-warm md:px-12 md:pt-40">
        <h1 className="font-display text-[clamp(2.2rem,5vw,4rem)]">Contact us</h1>
        <p className="mt-6 max-w-[26rem] text-lg leading-relaxed text-warm/85">Get in touch with our team to discuss how our microbial solutions can address your specific needs.</p>
        <h2 className={`${h} mt-12`}>Phone</h2>
        <ul className="mt-2">{CONTACT.phones.map((p) => <li key={p}><a className={link} href={`tel:+91${p}`}>{p}</a></li>)}</ul>
        <h2 className={`${h} mt-8`}>Email</h2>
        <a className="mt-2 inline-block break-all py-1 text-lg hover:text-gold-light" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <h2 className={`${h} mt-8`}>Address</h2>
        <address className="mt-2 max-w-[22rem] not-italic leading-relaxed">{CONTACT.address}</address>
        <a className="mt-1 inline-block py-1 text-sm underline hover:text-gold-light" target="_blank" rel="noopener"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`}>Open in Google Maps</a>
        <h2 className={`${h} mt-8`}>Business hours</h2>
        <dl className="mt-3 max-w-xs space-y-1">
          {CONTACT.hours.map(([d, t]) => <div key={d} className="flex justify-between gap-4"><dt className="text-warm/70">{d}</dt><dd>{t}</dd></div>)}
        </dl>
        <h2 className={`${h} mt-8`}>Follow us</h2>
        <a className="mt-2 inline-block py-1 underline hover:text-gold-light" href={CONTACT.instagram} target="_blank" rel="noopener">Instagram</a>
      </section>
      <section className="px-5 py-16 text-ink md:px-16 md:pt-40">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-8 font-display text-2xl">Send a message</h2>
          <Form />
        </div>
      </section>
    </main>
  );
}
