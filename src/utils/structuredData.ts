// schema.org JSON-LD for search engines (rendered by BaseHead). One Person and
// one WebSite per locale, linked by @id so every page refers to the same
// entities instead of repeating them.
import { getImage } from 'astro:assets';
import profilePhoto from '@/assets/foto-perfil.png';
import { SITE, SITE_COPY } from '@/site.config';
import { localizePath, useTranslations, type Lang } from '@/i18n/ui';
import type { WorkEntry } from '@/utils/work';

export type JsonLd = Record<string, unknown>;

const absolute = (path: string, site: URL) => new URL(path, site).href;
const homeUrl = (lang: Lang, site: URL) => absolute(localizePath(lang), site);

export const personId = (lang: Lang, site: URL) => `${homeUrl(lang, site)}#person`;
export const websiteId = (lang: Lang, site: URL) => `${homeUrl(lang, site)}#website`;

export async function personSchema(lang: Lang, site: URL): Promise<JsonLd> {
  const photo = await getImage({ src: profilePhoto, width: 512, format: 'png' });
  return {
    '@type': 'Person',
    '@id': personId(lang, site),
    name: SITE.name,
    jobTitle: SITE_COPY[lang].role,
    description: SITE_COPY[lang].tagline,
    url: homeUrl(lang, site),
    image: absolute(photo.src, site),
    sameAs: SITE.social.map(({ href }) => href),
  };
}

export function websiteSchema(lang: Lang, site: URL): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': websiteId(lang, site),
    name: SITE.name,
    description: SITE_COPY[lang].description,
    url: homeUrl(lang, site),
    inLanguage: lang,
    author: { '@id': personId(lang, site) },
  };
}

/** Project page: the work itself plus its breadcrumb (Home › Work › Project). */
export function workSchemas(entry: WorkEntry, lang: Lang, pageUrl: URL, site: URL, image?: string): JsonLd[] {
  const { title, summary, date, endDate, tags, url, repo } = entry.data;
  const t = useTranslations(lang);
  const work: JsonLd = {
    '@type': repo ? 'SoftwareSourceCode' : 'CreativeWork',
    name: title,
    description: summary,
    url: pageUrl.href,
    inLanguage: lang,
    dateCreated: date.toISOString().slice(0, 10),
    ...(endDate && { dateModified: endDate.toISOString().slice(0, 10) }),
    keywords: tags.join(', '),
    ...(image && { image }),
    ...(repo && { codeRepository: repo }),
    ...(url && { sameAs: url }),
    author: { '@id': personId(lang, site) },
    isPartOf: { '@id': websiteId(lang, site) },
  };
  const breadcrumb: JsonLd = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: SITE.name, item: homeUrl(lang, site) },
      { name: t('nav.work'), item: absolute(localizePath(lang, 'work'), site) },
      { name: title, item: pageUrl.href },
    ].map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
  };
  return [work, breadcrumb];
}
