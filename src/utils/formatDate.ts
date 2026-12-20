// src/utils/formatDate.ts
import type { Lang } from '@/i18n/ui';

type DateStyle = 'long' | 'medium' | 'short' | 'compact' | 'month';

const dateStyles: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  long: { dateStyle: 'long' },
  medium: { dateStyle: 'medium' },
  short: { dateStyle: 'short' },
  compact: { year: 'numeric', month: '2-digit' },
  month: { year: 'numeric', month: 'short' },
};

const locales: Record<Lang, string> = { en: 'en-US', es: 'es-AR' };

export function formatDate(
  date: Date,
  style: DateStyle = 'long',
  lang: Lang = 'en',
  options?: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(locales[lang], {
    timeZone: 'UTC',
    ...dateStyles[style],
    ...options,
  }).format(date);
}

/** "Aug 2026 – Present" style range; `endLabel` is used when there is no end date. */
export function formatPeriod(start: Date, end: Date | undefined, lang: Lang, endLabel: string) {
  return `${formatDate(start, 'month', lang)} – ${end ? formatDate(end, 'month', lang) : endLabel}`;
}
