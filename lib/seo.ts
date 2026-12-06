import type { Metadata } from "next";

import { heroPhoto } from "./gallery";
import { getDictionary, localePath, locales, type Locale } from "./i18n";
import { activeSocials, site, siteUrl } from "./site";

const absolute = (path: string) => new URL(path, siteUrl).toString();

export function buildMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const path = localePath(locale);
  const otherLocales = locales.filter((l) => l !== locale);

  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: t.meta.title },
    description: t.meta.description,
    keywords: t.meta.keywords,
    applicationName: site.name,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    publisher: site.name,
    category: "portfolio",
    alternates: {
      canonical: path,
      languages: {
        fr: localePath("fr"),
        en: localePath("en"),
        "x-default": localePath("fr"),
      },
    },
    openGraph: {
      type: "profile",
      firstName: site.firstName,
      lastName: site.lastName,
      url: path,
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: t.meta.ogLocale,
      alternateLocale: otherLocales.map((l) => getDictionary(l).meta.ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      // Renseigner ces variables d'environnement avec les codes fournis par
      // Google Search Console et Bing Webmaster Tools (méthode « balise HTML »).
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    formatDetection: { telephone: false },
  };
}

/** Données structurées Schema.org (Person + ProfilePage + WebSite). */
export function structuredData(locale: Locale) {
  const t = getDictionary(locale);
  const pageUrl = absolute(localePath(locale));
  const personId = `${siteUrl}/#person`;
  const sameAs = activeSocials.map(([, url]) => url);

  const person = {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    givenName: site.firstName,
    familyName: site.lastName,
    url: siteUrl,
    image: absolute(heroPhoto.src),
    description: t.meta.description,
    knowsAbout: [
      "Aviation",
      "Flight Dispatch",
      "Flight Operations",
      "Artificial Intelligence",
      "Digital Technology",
      "Digital Product Development",
      "Entrepreneurship",
      "Leadership",
      "Innovation",
    ],
    knowsLanguage: ["fr", "en"],
    nationality: {
      "@type": "Country",
      name: locale === "fr" ? site.location.countryFr : site.location.countryEn,
    },
    homeLocation: {
      "@type": "Place",
      name: `${site.location.city}, ${site.location.region}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        addressCountry: site.location.countryCode,
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "professional",
      telephone: site.whatsapp.display.replace(/\s/g, ""),
      url: `https://wa.me/${site.whatsapp.number}`,
      availableLanguage: ["French", "English"],
      ...(site.email ? { email: site.email } : {}),
    },
    ...(site.email ? { email: `mailto:${site.email}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        inLanguage: ["fr", "en"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: locale,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
      },
      person,
    ],
  };
}

export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
