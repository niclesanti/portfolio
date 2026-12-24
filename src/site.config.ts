// Single source of the site's identity copy. Header, Footer, the pages and
// SEO defaults read from here instead of hardcoding it. Localized strings are
// keyed by locale (see src/i18n/ui.ts for the supported languages).
import type { Lang } from '@/i18n/ui';

export const SITE = {
  name: 'Santiago Nicle',
  email: 'niclesantiago@gmail.com',
  // Core stack and locations, shown in the hero's API-response card.
  coreStack: ['Java', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Docker'],
  locations: ['Santa Fe, Argentina', 'Rosario, Argentina'],
  // Source of this site, linked from the footer.
  repo: 'https://github.com/niclesanti/portfolio',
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
  {
    role: string;
    // Job titles listed in the hero's API-response card.
    roles: readonly string[];
    tagline: string;
    description: string;
    seeking: string;
    // Where the owner works from, shown under the name on the home page.
    location: string;
    availability: string;
  }
> = {
  en: {
    role: 'Backend Developer · Java & Spring Boot',
    roles: ['Backend Developer', 'Full-Stack Developer'],
    tagline:
      'I design robust, maintainable systems, built to scale, that solve real operational problems.',
    description:
      'Portfolio of Santiago Nicle, backend developer (Java & Spring Boot): software architecture, data modeling, security and infrastructure.',
    seeking: 'Backend or Full-Stack roles',
    location: 'Santa Fe and Rosario, Argentina',
    availability: 'Full-time · Remote, hybrid or on-site',
  },
  es: {
    role: 'Backend Developer · Java & Spring Boot',
    roles: ['Desarrollador Backend', 'Desarrollador Full-Stack'],
    tagline:
      'Diseño sistemas robustos, mantenibles y escalables a futuro que resuelven problemas operativos reales.',
    description:
      'Portfolio de Santiago Nicle, desarrollador backend (Java y Spring Boot): arquitectura de software, modelado de datos, seguridad e infraestructura.',
    seeking: 'Roles Backend o Full-Stack',
    location: 'Santa Fe y Rosario, Argentina',
    availability: 'Full-time · Remoto, híbrido o presencial',
  },
};

export const NAV_LINKS = [
  { key: 'nav.work', path: 'work' },
  { key: 'nav.about', path: 'about' },
] as const;
