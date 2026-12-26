import data from '@/content/films.json';

export type FilmStage = { title: string; note: string; shown?: string };

/** Only what a visitor should see: the manifest also holds edit points and shots still to film. */
export function filmStages(slug: string): FilmStage[] {
  const all = data as Record<string, { t: string; n: string; shown?: string }[]>;
  return all[slug].map(({ t, n, shown }) => ({ title: t, note: n, ...(shown && { shown }) }));
}
