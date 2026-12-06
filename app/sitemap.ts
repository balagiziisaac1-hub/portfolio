import type { MetadataRoute } from "next";

import { localePath, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}${localePath(l)}`]));
  return locales.map((locale) => ({
    url: `${siteUrl}${localePath(locale)}`,
    changeFrequency: "monthly",
    priority: locale === "fr" ? 1 : 0.9,
    alternates: { languages },
  }));
}
