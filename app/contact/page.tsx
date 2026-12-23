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
  ['How do I ask about a product?', 'Send the form on this page, or press Enquire on a product category and we will know which one you mean.'],
  ['Can you make a formulation for a specific problem?', 'We develop tailored formulations to address specific challenges and requirements. Tell us yours in the message.'],
  ['When can I reach you?', CONTACT.hours.map(([d, t]) => `${d}: ${t}`).join('. ') + '.'],
];

export default function Contact() {
  const q = encodeURIComponent(CONTACT.address);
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

      <section className="ct-connect" aria-labelledby="ct-form-title">
        {/* decoration only: a micelle, as in the logo */}
        <svg className="ct-micelle" viewBox="-200 -200 400 400" aria-hidden="true" focusable="false">
          <circle r="190" strokeDasharray="1 9" />
          <circle r="150" />
          <circle r="58" strokeDasharray="3 6" />
          <g className="ct-spin">
            {Array.from({ length: 18 }, (_, i) => (
              <g key={i} transform={`rotate(${i * 20})`}>
                <path d="M0 -72q9 -14 0 -28t0 -28" />
                <circle cy="-136" r="8" />
              </g>
            ))}
          </g>
        </svg>
        <div className="ct-wrap">
          <div className="ct-intro">
            <h2 id="ct-form-title" data-reveal="up">Let&rsquo;s <em>Connect</em></h2>
            <p data-reveal="up">Tell us about your crop, pond, herd or process. Our team will reply by email.</p>
            <address>
              <dl className="ct-details">
                <div data-reveal="up">
                  <dt>Call us</dt>
                  <dd>{CONTACT.phones.map((n) => <a key={n} href={`tel:+91${n}`}>+91 {n}</a>)}</dd>
                </div>
                <div data-reveal="up">
                  <dt>Email</dt>
                  <dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd>
                </div>
                <div data-reveal="up">
                  <dt>Visit</dt>
                  <dd><span>{CONTACT.company}</span><span>{CONTACT.address}</span></dd>
                </div>
                <div data-reveal="up">
                  <dt>Follow</dt>
                  <dd><a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a></dd>
                </div>
              </dl>
            </address>
          </div>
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
