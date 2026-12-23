import type { ReactNode } from 'react';

export function Banner({ image, alt, title, line }: { image: string; alt: string; title: string; line: string }) {
  return (
    <section className="banner">
      <div className="wrap banner-grid">
        <div>
          <h1>{title}</h1>
          <p>{line}</p>
        </div>
        <div className="banner-photo">
          <img alt={alt} fetchPriority="high" src={`/images/${image}-1600.webp`}
            srcSet={`/images/${image}-800.webp 800w, /images/${image}-1600.webp 1600w, /images/${image}-2400.webp 2400w`} sizes="(max-width: 800px) 120vw, 700px" />
        </div>
      </div>
    </section>
  );
}

/** Image and text side by side; `flip` puts the image on the right from tablet width up. */
export function Split({ id, image, alt, flip, mist, children }: { id?: string; image: string; alt: string; flip?: boolean; mist?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`band${mist ? ' mist' : ''}`}>
      <div className={`wrap split${flip ? ' flip' : ''}`}>
        <div className="photo" data-reveal="mask"><img src={`/images/${image}.webp`} alt={alt} loading="lazy" /></div>
        <div data-reveal="up">{children}</div>
      </div>
    </section>
  );
}
