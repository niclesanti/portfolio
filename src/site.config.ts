// Single source of the site's identity copy. Header, Footer, the pages and
// SEO defaults read from here instead of hardcoding it. Localized strings are
// keyed by locale (see src/i18n/ui.ts for the supported languages).
import type { Lang } from '@/i18n/ui';

export const SITE = {
  name: 'Santiago Nicle',
  email: 'niclesantiago@gmail.com',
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
  // GoatCounter site code (https://<code>.goatcounter.com). Empty disables
  // analytics and the privacy note in the footer.
  analytics: {
    goatcounter: 'niclesanti' as string,
  },
  // Browser UI color (mobile address bar) per theme. Must match --paper in
  // src/styles/global.css (and background_color in public/site.webmanifest);
  // meta tags can't read CSS variables.
  themeColor: {
    light: '#f8f8f6',
    dark: '#0d0e10',
  },
} as const;

export const SITE_COPY: Record<
  Lang,
  {
    role: string;
    tagline: string;
    description: string;
    seeking: string;
    // Where the owner works from, shown under the name on the home page.
    location: string;
    availability: string;
  }
> = {
  en: {
    role: 'Software Developer · Java & Spring Boot',
    tagline:
      'I design robust, maintainable systems, built to scale, that solve real operational problems.',
    description:
      'Portfolio of Santiago Nicle, software developer (Java & Spring Boot): software architecture, data modeling, security and infrastructure.',
    seeking: 'Backend or Full-Stack roles',
    location: 'Santa Fe and Rosario, Argentina',
    availability: 'Full-time availability · On-site, hybrid or remote',
  },
  es: {
    role: 'Desarrollador de Software · Java & Spring Boot',
    tagline:
      'Diseño sistemas robustos, mantenibles y escalables a futuro que resuelven problemas operativos reales.',
    description:
      'Portfolio de Santiago Nicle, desarrollador de software (Java y Spring Boot): arquitectura de software, modelado de datos, seguridad e infraestructura.',
    seeking: 'Roles Backend o Full-Stack',
    location: 'Santa Fe y Rosario, Argentina',
    availability: 'Disponibilidad full-time · Presencial, híbrido o remoto',
  },
};

export const NAV_LINKS = [
  { key: 'nav.work', path: 'work' },
  { key: 'nav.about', path: 'about' },
] as const;
