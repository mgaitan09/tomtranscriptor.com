import { translations, type Lang } from './translations';

export function getLang(url: URL): Lang {
  const [, locale] = url.pathname.split('/');
  if (locale === 'es' || locale === 'pt') return locale;
  return 'en';
}

export function t(lang: Lang) {
  return translations[lang];
}

export function localizedPath(lang: Lang, path: string = ''): string {
  if (lang === 'en') return `/${path}`;
  return `/${lang}/${path}`;
}
