// Single source of the site's identity copy. Header, Footer, the pages and
// SEO defaults read from here instead of hardcoding it. Localized strings are
// keyed by locale (see src/i18n/ui.ts for the supported languages).
import type { Lang } from '@/i18n/ui';

export const SITE = {
  name: 'Santiago Nicle',
  email: 'niclesantiago@gmail.com',
  location: 'Santa Fe, Argentina',
  social: [
    { label: 'GitHub', href: 'https://github.com/niclesanti' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/santiago-nicle' },
  ],
  // CV files are looked up in public/cv/. The download button only renders
  // once the PDF for the current locale exists.
  cv: {
    en: 'cv/santiago-nicle-cv-en.pdf',
    es: 'cv/santiago-nicle-cv-es.pdf',
  },
} as const;

export const SITE_COPY: Record<
  Lang,
  { role: string; tagline: string; description: string; status: string }
> = {
  en: {
    role: 'Backend Developer · Java & Spring Boot',
    tagline:
      'I design robust, maintainable systems, built to scale, that solve real operational problems.',
    description:
      'Portfolio of Santiago Nicle, backend developer (Java & Spring Boot): software architecture, data modeling, security and infrastructure.',
    status: 'Open to full-time backend or full stack roles · Remote, hybrid or on-site in Santa Fe / Rosario, Argentina',
  },
  es: {
    role: 'Backend Developer · Java & Spring Boot',
    tagline:
      'Diseño sistemas robustos, mantenibles y escalables a futuro que resuelven problemas operativos reales.',
    description:
      'Portfolio de Santiago Nicle, desarrollador backend (Java y Spring Boot): arquitectura de software, modelado de datos, seguridad e infraestructura.',
    status: 'Disponible para roles backend o full stack, full-time · Remoto, híbrido o presencial en Santa Fe / Rosario, Argentina',
  },
};

export const NAV_LINKS = [
  { key: 'nav.work', path: 'work' },
  { key: 'nav.about', path: 'about' },
] as const;
