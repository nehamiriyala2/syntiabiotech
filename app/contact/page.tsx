import type { Metadata } from 'next';
import Form from '@/components/contact/Form';
import { CATEGORIES, CONTACT, INDUSTRIES, STRAINS } from '@/content/site';
import './contact.css';

const title = 'Contact | Synthia Biotech';
const description = `Contact Synthia Biotech, Hyderabad. Phone ${CONTACT.phones.join(' or ')}.`;
export const metadata: Metadata = { title, description, openGraph: { title, description, images: ['/images/og.jpg'] } };

const FAQ: [string, string][] = [
  ['What does Synthia Biotech make?', `Bacillus-based products in four categories: ${CATEGORIES.map((c) => c.name).join(', ')}.`],
  ['Which industries do you serve?', `${INDUSTRIES.map((i) => i.name).join(', ')}.`],
  ['Which Bacillus species do you research?', `${STRAINS.map((s) => s.name).join(', ')}.`],
  ['How do I ask about a product?', 'Choose a category in the form on this page, or press Enquire on the Products page and the category is filled in for you.'],
  ['Can you make a formulation for a specific problem?', 'We develop tailored formulations to address specific challenges and requirements. Tell us yours in the message.'],
  ['When can I reach you?', CONTACT.hours.map(([d, t]) => `${d}: ${t}`).join('. ') + '.'],
];

export default function Contact() {
  const q = encodeURIComponent(CONTACT.address);
  const maps = `https://www.google.com/maps/search/?api=1&query=${q}`;
  return (
    <main className="ct">
      <section className="ct-hero" aria-labelledby="ct-title">
        <div className="ct-wrap ct-hero-grid">
          <div>
            <h1 id="ct-title">Contact us</h1>
            <p>Get in touch with our team to discuss how our microbial solutions can address your specific needs.</p>
          </div>
          <div className="ct-visual" data-reveal="up">
            <div>
              <img alt="A researcher using a pipette in a laboratory" fetchPriority="high" src="/images/who-lab.webp" />
            </div>
          </div>
        </div>
      </section>

      <section className="ct-details" aria-label="Contact details">
        <ol className="ct-wrap ct-rows">
          <li data-reveal="up">
            <span aria-hidden>01</span>
            <h2>Phone</h2>
            <p className="ct-big">{CONTACT.phones.map((n) => <a key={n} href={`tel:+91${n}`}>{n}</a>)}</p>
            <a className="ct-go" href={`tel:+91${CONTACT.phones[0]}`} aria-label={`Call ${CONTACT.phones[0]}`}>→</a>
          </li>
          <li data-reveal="up">
            <span aria-hidden>02</span>
            <h2>Email</h2>
            <div>
              <p className="ct-big"><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
              <a className="ct-sub" href={CONTACT.instagram} target="_blank" rel="noopener">Instagram</a>
            </div>
            <a className="ct-go" href={`mailto:${CONTACT.email}`} aria-label="Send an email">→</a>
          </li>
          <li data-reveal="up">
            <span aria-hidden>03</span>
            <h2>Address</h2>
            <div>
              <address className="ct-big">{CONTACT.address}</address>
              <a className="ct-sub" target="_blank" rel="noopener" href={maps}>Open in Google Maps</a>
            </div>
            <a className="ct-go" target="_blank" rel="noopener" href={maps} aria-label="Open the address in Google Maps">→</a>
          </li>
        </ol>
      </section>

      <section className="ct-message" aria-labelledby="ct-form-title">
        <div className="ct-wrap">
          <h2 id="ct-form-title">Send a message</h2>
          <div className="ct-form" data-reveal="up"><Form /></div>
        </div>
      </section>

      <section className="ct-visit" aria-labelledby="ct-map-title">
        <div className="ct-wrap">
          <div className="ct-map-col">
            <h2 id="ct-map-title">Find us</h2>
            <iframe className="ct-map" title="Map showing the Synthia Biotech address" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${q}&output=embed`} />
          </div>
          <div className="ct-hours-col" data-reveal="up">
            <h3>Business hours</h3>
            <dl className="ct-hours">
              {CONTACT.hours.map(([d, t]) => <div key={d}><dt>{d}</dt><dd>{t}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="ct-faq" aria-labelledby="ct-faq-title">
        <div className="ct-wrap">
          <h2 id="ct-faq-title">Common questions</h2>
          {FAQ.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>
    </main>
  );
}
