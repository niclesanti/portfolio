import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/ui';

export type WorkEntry = CollectionEntry<'work'>;

/** Published work entries for a locale (src/content/work/<lang>/*.md), in display order. */
export async function getWork(lang: Lang): Promise<WorkEntry[]> {
  const entries = await getCollection(
    'work',
    ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft,
  );
  return entries.sort(
    (a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

/** URL slug of an entry without its locale folder: "en/foo" -> "foo". */
export function workSlug(entry: WorkEntry): string {
  return entry.id.split('/').slice(1).join('/');
}

/** getStaticPaths() payload for the /work/[id] routes of a locale. */
export async function getWorkPaths(lang: Lang) {
  const entries = await getWork(lang);
  return entries.map((entry) => ({ params: { id: workSlug(entry) }, props: { entry } }));
}
