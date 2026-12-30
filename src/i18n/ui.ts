// UI strings and locale helpers. Spanish is the default locale (served at
// the site root); English lives under /en/. Content that is specific to the
// owner's profile lives in src/site.config.ts and src/data/profile.ts.
import { getRelativeLocaleUrl } from 'astro:i18n';

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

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

/** Builds a localized internal URL, e.g. localizePath('en', 'work') -> /portfolio/en/work/ */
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
    'nav.primary': 'Primary',
    'nav.switch': 'Ver en español',
    'nav.skip': 'Skip to content',
    'theme.toggle': 'Dark theme',
    'hero.cta.work': 'View projects',
    'hero.cta.cv': 'Download CV',
    'hero.cta.contact': 'Get in touch',
    'section.work': 'Selected projects',
    'section.experience': 'Experience',
    'section.skills': 'Skills',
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
    'work.architecture': 'Architecture diagram',
    'work.architecturePlural': 'Architecture diagrams',
    'work.screenshots': 'Screenshots',
    'work.mobile': 'Mobile app',
    'work.planned': 'Planned',
    'work.diagramsNote': 'Diagram labels are in Spanish.',
    'gallery.viewer': 'Image viewer',
    'gallery.open': 'Enlarge image',
    'gallery.openAll': 'View screenshots',
    'gallery.zoomIn': 'Zoom in',
    'gallery.zoomOut': 'Zoom out',
    'gallery.original': 'Open full size in a new tab',
    'gallery.close': 'Close',
    'gallery.prev': 'Previous image',
    'gallery.next': 'Next image',
    'about.title': 'About me',
    'about.photoAlt': 'Portrait of Santiago Nicle',
    'contact.heading': 'Looking for a backend developer?',
    'contact.body': 'I am available for full-time roles. The fastest way to reach me is email.',
    'contact.copy': 'Copy',
    'contact.copyLabel': 'Copy email address',
    'contact.copied': 'Copied',
    'contact.copyFailed': "Couldn't copy. Select the address instead.",
    'experience.full': 'Full experience',
    'skills.all': 'All skills',
    'contact.status': 'available for full-time roles',
    'footer.links': 'Social and contact',
    'footer.top': 'Top',
    'footer.privacy': 'No cookies · anonymous visit stats',
    'footer.privacyTitle': 'Visits are counted with GoatCounter, without cookies or personal data.',
    'notFound.code': 'HTTP 404 · Not Found',
    'notFound.title': "This page doesn't exist.",
    'notFound.body': 'The link might be broken, or the page may have moved.',
    'notFound.back': 'Back home',
  },
  es: {
    'nav.work': 'Proyectos',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.primary': 'Principal',
    'nav.switch': 'View in English',
    'nav.skip': 'Saltar al contenido',
    'theme.toggle': 'Tema oscuro',
    'hero.cta.work': 'Ver proyectos',
    'hero.cta.cv': 'Descargar CV',
    'hero.cta.contact': 'Contactame',
    'section.work': 'Proyectos destacados',
    'section.experience': 'Experiencia',
    'section.skills': 'Habilidades',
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
    'work.architecture': 'Diagrama de arquitectura',
    'work.architecturePlural': 'Diagramas de arquitectura',
    'work.screenshots': 'Capturas',
    'work.mobile': 'App móvil',
    'work.planned': 'Planificado',
    'work.diagramsNote': '',
    'gallery.viewer': 'Visor de imágenes',
    'gallery.open': 'Ampliar imagen',
    'gallery.openAll': 'Ver capturas',
    'gallery.zoomIn': 'Acercar',
    'gallery.zoomOut': 'Alejar',
    'gallery.original': 'Abrir en tamaño completo en otra pestaña',
    'gallery.close': 'Cerrar',
    'gallery.prev': 'Imagen anterior',
    'gallery.next': 'Imagen siguiente',
    'about.title': 'Sobre mí',
    'about.photoAlt': 'Retrato de Santiago Nicle',
    'contact.heading': '¿Buscás un desarrollador backend?',
    'contact.body': 'Estoy disponible para posiciones full-time. La forma más rápida de contactarme es por email.',
    'contact.copy': 'Copiar',
    'contact.copyLabel': 'Copiar dirección de email',
    'contact.copied': 'Copiado',
    'contact.copyFailed': 'No se pudo copiar. Seleccioná la dirección.',
    'experience.full': 'Experiencia completa',
    'skills.all': 'Todas las habilidades',
    'contact.status': 'disponible para full-time',
    'footer.links': 'Redes y contacto',
    'footer.top': 'Arriba',
    'footer.privacy': 'Sin cookies · estadísticas anónimas',
    'footer.privacyTitle': 'Las visitas se cuentan con GoatCounter, sin cookies ni datos personales.',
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
