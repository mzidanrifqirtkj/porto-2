export type Locale = 'en' | 'id';

export function resolveCvHref(locale: Locale): string {
  return `/cv/cv-${locale}.pdf`;
}

export function resolveCvFilename(locale: Locale): string {
  return `cv-${locale}.pdf`;
}
