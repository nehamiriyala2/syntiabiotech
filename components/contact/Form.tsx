'use client';

import { FormEvent, useEffect, useState } from 'react';
import { CATEGORIES, CONTACT } from '@/content/site';

// Put NEXT_PUBLIC_WEB3FORMS_KEY=your-key in .env.local, then rebuild.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>;

function check(d: FormData): Errors {
  const v = (k: string) => String(d.get(k) ?? '').trim();
  const e: Errors = {};
  if (v('name').length < 2) e.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) e.email = 'Enter a valid email address.';
  const digits = v('phone').replace(/\D/g, '');
  if (!/^[+\d\s()-]*$/.test(v('phone')) || digits.length < 10 || digits.length > 15) e.phone = 'Enter a phone number of at least 10 digits.';
  if (v('message').length < 10) e.message = 'Tell us a little more (at least 10 characters).';
  return e;
}

export default function Form() {
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured'>('idle');

  useEffect(() => {
    const id = new URLSearchParams(location.search).get('category');
    setCategory(CATEGORIES.find((c) => c.id === id)?.name ?? '');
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

  const input = 'mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-base text-ink focus:border-crimson';
  const field = (name: keyof Errors, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block font-semibold">
      {label}
      <input name={name} {...props} className={input} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />
      {errors[name] && <span id={`${name}-error`} className="mt-1 block text-sm font-normal text-crimson">{errors[name]}</span>}
    </label>
  );

  return (
    <form noValidate onSubmit={submit} className="space-y-5">
      {field('name', 'Name', { autoComplete: 'name' })}
      <div className="grid gap-5 sm:grid-cols-2">
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
      </div>
      <label className="block font-semibold">
        Category
        <select name="category" value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
          <option value="">General enquiry</option>
          {CATEGORIES.map((c) => <option key={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="block font-semibold">
        Message
        <textarea name="message" rows={5} className={input} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
        {errors.message && <span id="message-error" className="mt-1 block text-sm font-normal text-crimson">{errors.message}</span>}
      </label>
      {/* spam trap: people never see or tick this */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
      <button type="submit" disabled={state === 'sending'} className="rounded-full bg-crimson px-10 py-4 font-semibold text-warm hover:bg-red disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <div role="status" aria-live="polite">
        {state === 'sent' && <p className="rounded-xl border border-gold bg-white p-4">Thank you. Your message has been sent and we will reply by email.</p>}
        {(state === 'failed' || state === 'unconfigured') && (
          <p className="rounded-xl border border-crimson bg-white p-4">
            {state === 'failed' ? 'Your message could not be sent. Please try again, or' : 'The form is not connected yet, so your message was not sent. Please'} email us at{' '}
            <a className="font-semibold underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
