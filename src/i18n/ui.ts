// UI strings and locale helpers. English is the default locale (served at
// the site root); Spanish lives under /es/. Content that is specific to the
// owner's profile lives in src/site.config.ts and src/data/profile.ts.
import { getRelativeLocaleUrl } from 'astro:i18n';

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

/** Resolves the locale Astro detected for the current route. */
export function resolveLang(currentLocale: string | undefined): Lang {
  return isLang(currentLocale) ? currentLocale : defaultLang;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes a public asset path (e.g. "/favicon.svg") with the deploy base path. */
export function withBase(path: string): string {
  return `${BASE}/${path.replace(/^\//, '')}`;
}

/** Builds a localized internal URL, e.g. localizePath('es', 'work') -> /portfolio/es/work/ */
export function localizePath(lang: Lang, path = ''): string {
  return getRelativeLocaleUrl(lang, path.replace(/^\//, ''));
}

/** Returns the current path without the base path and locale prefix. */
export function unlocalizedPath(pathname: string): string {
  let path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  path = path.replace(/^\/+/, '');
  const [first, ...rest] = path.split('/');
  if (isLang(first) && first !== defaultLang) path = rest.join('/');
  return path;
}

export const ui = {
  en: {
    'nav.work': 'Projects',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.switch': 'Ver en español',
    'theme.toggle': 'Switch between light and dark theme',
    'hero.status': 'Open to work',
    'hero.cta.work': 'View projects',
    'hero.cta.cv': 'Download CV',
    'hero.cta.contact': 'Get in touch',
    'section.work': 'Selected projects',
    'section.experience': 'Experience',
    'section.skills': 'Skills',
    'section.about': 'About',
    'section.education': 'Education',
    'section.contact': 'Contact',
    'section.howIWork': 'How I work',
    'section.learning': 'Currently learning',
    'section.languages': 'Languages',
    'work.all': 'View all projects',
    'work.back': 'All projects',
    'work.title': 'Projects',
    'work.description': 'Backend-focused projects: architecture, data modeling, security and infrastructure.',
    'work.role': 'Role',
    'work.period': 'Period',
    'work.context': 'Context',
    'work.stack': 'Stack',
    'work.live': 'Visit live',
    'work.source': 'View source',
    'work.private': 'Private repository (client project)',
    'work.present': 'Present',
    'about.more': 'More about me',
    'about.title': 'About me',
    'about.photoAlt': 'Portrait of Santiago Nicle',
    'contact.heading': 'Looking for a backend developer?',
    'contact.body': 'I am available for full-time roles. The fastest way to reach me is email.',
    'footer.built': 'Built with Astro',
    'footer.source': 'Source',
    'experience.full': 'Full experience',
    'footer.top': 'Top',
    'notFound.code': 'HTTP 404 · Not Found',
    'notFound.title': "This page doesn't exist.",
    'notFound.body': 'The link might be broken, or the page may have moved.',
    'notFound.back': 'Back home',
  },
  es: {
    'nav.work': 'Proyectos',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.switch': 'View in English',
    'theme.toggle': 'Cambiar entre tema claro y oscuro',
    'hero.status': 'Disponible para trabajar',
    'hero.cta.work': 'Ver proyectos',
    'hero.cta.cv': 'Descargar CV',
    'hero.cta.contact': 'Contactame',
    'section.work': 'Proyectos destacados',
    'section.experience': 'Experiencia',
    'section.skills': 'Habilidades',
    'section.about': 'Sobre mí',
    'section.education': 'Educación',
    'section.contact': 'Contacto',
    'section.howIWork': 'Cómo trabajo',
    'section.learning': 'Aprendiendo ahora',
    'section.languages': 'Idiomas',
    'work.all': 'Ver todos los proyectos',
    'work.back': 'Todos los proyectos',
    'work.title': 'Proyectos',
    'work.description': 'Proyectos con foco en backend: arquitectura, modelado de datos, seguridad e infraestructura.',
    'work.role': 'Rol',
    'work.period': 'Período',
    'work.context': 'Contexto',
    'work.stack': 'Stack',
    'work.live': 'Ver en vivo',
    'work.source': 'Ver código',
    'work.private': 'Repositorio privado (proyecto de cliente)',
    'work.present': 'Actualidad',
    'about.more': 'Más sobre mí',
    'about.title': 'Sobre mí',
    'about.photoAlt': 'Retrato de Santiago Nicle',
    'contact.heading': '¿Buscás un desarrollador backend?',
    'contact.body': 'Estoy disponible para posiciones full-time. La forma más rápida de contactarme es por email.',
    'footer.built': 'Hecho con Astro',
    'footer.source': 'Código',
    'experience.full': 'Experiencia completa',
    'footer.top': 'Arriba',
    'notFound.code': 'HTTP 404 · No encontrado',
    'notFound.title': 'Esta página no existe.',
    'notFound.body': 'El enlace puede estar roto o la página se movió.',
    'notFound.back': 'Volver al inicio',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}
