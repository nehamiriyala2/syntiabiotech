'use client';

import { FormEvent, useEffect, useState } from 'react';
import { PRODUCTS } from '@/content/products';
import { CATEGORIES, CONTACT } from '@/content/site';

// Put NEXT_PUBLIC_WEB3FORMS_KEY=your-key in .env.local, then rebuild.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Errors = Partial<Record<'name' | 'email' | 'phone', string>>;

function check(d: FormData): Errors {
  const v = (k: string) => String(d.get(k) ?? '').trim();
  const e: Errors = {};
  if (v('name').length < 2) e.name = 'Enter your name.';
  const digits = v('phone').replace(/\D/g, '');
  if (!/^[+\d\s()-]*$/.test(v('phone')) || digits.length < 10 || digits.length > 15) e.phone = 'Enter a mobile number of at least 10 digits.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) e.email = 'Enter a valid email address.';
  return e;
}

export default function Form() {
  // set by the Enquire links (?category=… or ?product=…); sent with the message, not asked for
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured'>('idle');

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const chosen = CATEGORIES.find((c) => c.id === query.get('category')) ?? PRODUCTS.find((p) => p.slug === query.get('product'));
    setCategory(chosen?.name ?? '');
  }, []);

  async function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const found = check(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    if (!KEY) return setState('unconfigured');
    data.set('access_key', KEY);
    data.set('subject', `Website enquiry${category ? `: ${category}` : ''}`);
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const json = await res.json();
      if (!json.success) throw new Error();
      form.reset();
      setCategory('');
      setState('sent');
    } catch {
      setState('failed');
    }
  }

  const field = (name: keyof Errors, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label className="ct-field">
        <input name={name} required placeholder=" " {...props} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />
        <span>{label}</span>
      </label>
      {errors[name] && <p id={`${name}-error`} className="ct-error">{errors[name]}</p>}
    </div>
  );

  return (
    <form noValidate onSubmit={submit}>
      {category && (
        <p className="ct-about">
          <span>Enquiry about {category}</span>
          <button type="button" onClick={() => setCategory('')}>Remove</button>
          <input type="hidden" name="category" value={category} />
        </p>
      )}
      <div className="ct-fields">
        {field('name', 'Name', { autoComplete: 'name' })}
        {field('phone', 'Mobile', { type: 'tel', autoComplete: 'tel' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
      </div>
      <label className="ct-field">
        <textarea name="message" rows={4} placeholder=" " />
        <span>Message <small>(optional)</small></span>
      </label>
      {/* spam trap: people never see or tick this */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
      <button type="submit" disabled={state === 'sending'} className="btn ct-submit">
        {state === 'sending' ? 'Sending…' : 'Submit Enquiry'}
      </button>
      <div role="status" aria-live="polite">
        {state === 'sent' && <p className="ct-note">Thank you. Your message has been sent and we will reply by email.</p>}
        {(state === 'failed' || state === 'unconfigured') && (
          <p className="ct-note">
            {state === 'failed' ? 'Your message could not be sent. Please try again, or' : 'The form is not connected yet, so your message was not sent. Please'} email us at{' '}
            <a className="font-semibold underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
