import { blogEn } from "./dictionaries/blog.en";
import { blogEs } from "./dictionaries/blog.es";
import { heroEn } from "./dictionaries/hero.en";
import { heroEs } from "./dictionaries/hero.es";
import { navigationEn } from "./dictionaries/navigation.en";
import { navigationEs } from "./dictionaries/navigation.es";
import { pagesEn } from "./dictionaries/pages.en";
import { pagesEs } from "./dictionaries/pages.es";
import { seoEn } from "./dictionaries/seo.en";
import { seoEs } from "./dictionaries/seo.es";

export const languages = {
  es: "Español",
  en: "English",
} as const;

export const defaultLang = "es";
export const showDefaultLang = true; // Keep the default language prefix in URLs (/es/...)

export const ui = {
  es: { ...navigationEs, ...seoEs, ...heroEs, ...blogEs, ...pagesEs },
  en: { ...navigationEn, ...seoEn, ...heroEn, ...blogEn, ...pagesEn },
} as const;

// Translated route segments; both locales currently share the same paths.
// To localize paths, define segments per locale, e.g. es: { about: 'sobre-mi' }.
export const routes = {
  en: {
    blog: "blog",
    projects: "projects",
  },
  es: {
    blog: "blog",
    projects: "projects",
  },
} as const;
