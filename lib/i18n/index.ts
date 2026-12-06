import en from "./en";
import fr from "./fr";

export type { Dictionary } from "./fr";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

const dictionaries = { fr, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

/** Chemin de la page d'accueil pour une langue donnée (le français est à la racine). */
export function localePath(locale: Locale) {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

export const htmlLang: Record<Locale, string> = { fr: "fr", en: "en" };
