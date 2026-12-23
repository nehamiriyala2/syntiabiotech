import Link from 'next/link';
import { CATEGORIES } from '@/content/site';

const TONES = ['bg-crimson text-warm', 'bg-[#8f1a20] text-warm', 'bg-[#5c1116] text-warm', 'bg-wine text-warm'];

/** Animation idea: cards stack on top of each other as you scroll (pure CSS sticky). */
export default function Categories() {
  return (
    <section className="bg-[#F3EDE2] px-5 py-12 text-ink md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-3xl md:text-5xl">Our Bacillus-based products</h2>
        <ul className="mt-12">
          {CATEGORIES.map((c, i) => (
            <li key={c.id} className="sticky mb-8" style={{ top: `${7 + i * 1.4}rem` }}>
              <Link href={`/products/#${c.id}`}
                className={`group flex min-h-60 flex-col justify-between rounded-3xl p-7 shadow-[0_-8px_30px_rgb(22_9_11/0.18)] md:p-12 ${TONES[i]}`}>
                <h3 className="font-display text-2xl md:text-4xl">{c.name}</h3>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                  <p className="max-w-[34rem] leading-relaxed text-warm/90 md:text-lg">{c.text}</p>
                  <span className="text-gold-light transition-transform group-hover:translate-x-2">View →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
