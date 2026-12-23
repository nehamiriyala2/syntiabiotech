import type { Metadata } from 'next';
import Form from '@/components/contact/Form';
import { Banner } from '@/components/ui/blocks';
import { CATEGORIES, CONTACT, INDUSTRIES, STRAINS } from '@/content/site';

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
  return (
    <main className="page">
      <Banner image="contact-banner" alt="A green leaf covered in water droplets" title="Contact us"
        line="Get in touch with our team to discuss how our microbial solutions can address your specific needs." />

      <section className="band">
        <div className="wrap cards cards-3">
          <div className="card pad">
            <h2 className="card-title">Phone</h2>
            {CONTACT.phones.map((p) => <p key={p}><a href={`tel:+91${p}`}>{p}</a></p>)}
          </div>
          <div className="card pad">
            <h2 className="card-title">Email</h2>
            <p><a className="break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
            <p><a href={CONTACT.instagram} target="_blank" rel="noopener">Instagram</a></p>
          </div>
          <div className="card pad">
            <h2 className="card-title">Address</h2>
            <address className="mt-2 not-italic">{CONTACT.address}</address>
            <p><a className="underline" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Open in Google Maps</a></p>
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap contact-grid">
          <div>
            <h2 className="band-title">Send a message</h2>
            <Form />
          </div>
          <div>
            <h2 className="band-title">Find us</h2>
            <iframe className="map" title="Map showing the Synthia Biotech address" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${q}&output=embed`} />
            <h3 className="mt-8">Business hours</h3>
            <dl className="hours">
              {CONTACT.hours.map(([d, t]) => <div key={d}><dt>{d}</dt><dd>{t}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap faq">
          <h2 className="band-title">Common questions</h2>
          {FAQ.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>
    </main>
  );
}
