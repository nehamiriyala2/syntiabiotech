import { CONTACT } from '@/content/site';

/** The company's Instagram profile, shown as an icon (contact page and footer). */
export default function Instagram() {
  return (
    <a className="social" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Synthia Biotech on Instagram (opens in a new tab)" title="Synthia Biotech on Instagram">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    </a>
  );
}
