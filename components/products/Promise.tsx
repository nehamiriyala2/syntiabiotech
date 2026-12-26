import Reveal from './Reveal';

// slide 37, with plain line icons in the site colours
const ITEMS: [string, string][] = [
  ['Non-Toxic', 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM8.5 12l2.5 2.5 4.5-5'],
  ['Up to 99% Bio-Based Formulas', 'M5 19c0-9 6-14 15-14 0 9-5 15-14 14zM5 19c3-5 6-7 10-9'],
  ['Recyclable Pack', 'M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4'],
  ['Skin-Safe and Gentle', 'M4 15h4l4 3h5a2 2 0 0 0 0-4h-4M12 3c3 4 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7z'],
  ['Natural/Renewable Ingredients', 'M12 21v-9M12 12C6 12 4 9 4 4c5 0 8 2 8 8zM12 14c0-5 3-7 8-7 0 5-3 7-8 7z'],
  ['Planet Safe', 'M12 3a9 9 0 1 0 .01 0zM3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18'],
];

export default function CleanerByNature() {
  return (
    <section className="nature">
      <div className="wrap">
        <Reveal as="h2">Cleaner by nature. Safer by design</Reveal>
        <Reveal delay={90}>Effective cleaning solutions designed with people and the planet in mind.</Reveal>
        <ul>
          {ITEMS.map(([name, d], i) => (
            <Reveal as="li" key={name} delay={i * 90}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{name}</Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
