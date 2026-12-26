import { ui, defaultLang, showDefaultLang, routes } from './ui';
export type Lang = keyof typeof ui;
type TranslationKey = keyof (typeof ui)[typeof defaultLang];
/** Detects the active language from the URL */
export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

/** Returns the t() helper for localized strings */
export function useTranslations(lang: string) {
  const fallback = ui[defaultLang] as Record<TranslationKey, string>;
  const current =
    (ui as Record<string, Partial<Record<TranslationKey, string>>>)[lang] ?? fallback;

  return function t(key: TranslationKey): string {
    return current[key] ?? fallback[key];
  };
}

/** Builds paths with or without the default language prefix */
export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, l: string = lang): string {
    const pathName = path.replaceAll('/', '');
    const hasTranslation =
      defaultLang !== l &&
      routes[l as keyof typeof routes] !== undefined &&
      (routes[l as keyof typeof routes] as Record<string, string>)[pathName] !== undefined;

    const translatedPath = hasTranslation
      ? '/' + (routes[l as keyof typeof routes] as Record<string, string>)[pathName]
      : path;

    return !showDefaultLang && l === defaultLang
      ? translatedPath
      : `/${l}${translatedPath}`;
  };
}

/** Extracts the canonical route key from the current URL */
export function getRouteFromUrl(url: URL): string | undefined {
  const pathname = new URL(url).pathname;
  const parts = pathname.split('/');
  const path = parts.pop() || parts.pop();
  if (!path) return undefined;
  const currentLang = getLangFromUrl(url);

  if (defaultLang === currentLang) {
    const firstRoute = Object.values(routes)[0] as Record<string, string>;
    return firstRoute[path] ?? undefined;
  }

  const langRoutes = routes[currentLang as keyof typeof routes] as Record<string, string> | undefined;
  if (!langRoutes) return path;

  const reversedKey = Object.keys(langRoutes).find((key) => langRoutes[key] === path);
  return reversedKey ?? path;
}

/** Returns hreflang alternates for SEO */
export function getAlternateLinks(url: URL, siteUrl: string) {
  const langs = Object.keys(ui) as Lang[];
  const route = getRouteFromUrl(url);

  return langs.map((l) => {
    const translatePath = useTranslatedPath(l);
    const href = siteUrl + translatePath(`/${route ?? ''}`);
    return { lang: l, href };
  });
}
