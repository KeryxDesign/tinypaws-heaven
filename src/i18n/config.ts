export const locales = ['en', 'it', 'sq'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const routes = {
  home: '',
  cats: 'cats',
  how: 'how-adoption-works',
  happy: 'happy-tails',
  about: 'about',
  adopt: 'adopt',
} as const;

export type RouteKey = keyof typeof routes;

export function localizedPath(lang: Locale, route: RouteKey): string {
  const slug = routes[route];
  const prefix = lang === defaultLocale ? '' : `/${lang}`;
  if (!slug) {
    return prefix ? `${prefix}/` : '/';
  }
  return `${prefix}/${slug}/`;
}

export const SITE_NAME = 'Tiny Paws Haven';
export const SITE_URL = 'https://tinypawshaven7.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/tinypawshaven7/';
export const INSTAGRAM_HANDLE = '@tinypawshaven7';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61577689811010';
export const FACEBOOK_NAME = 'Tiny Paws Haven';
export const EMAIL = 'tinypawshaven7@gmail.com';
export const MAILTO = 'mailto:tinypawshaven7@gmail.com';
