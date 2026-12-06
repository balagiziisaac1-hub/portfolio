/**
 * Informations personnelles et de contact.
 * C'est le seul fichier à modifier pour mettre à jour e-mail, réseaux, etc.
 * Un champ vide ("") n'est jamais affiché sur le site.
 */
export const site = {
  name: "Isaac Balagizi",
  firstName: "Isaac",
  lastName: "Balagizi",
  signatureTagline: "AVIATION | DIGITAL | INNOVATION",
  location: {
    city: "Beni",
    region: "Nord-Kivu",
    countryCode: "CD",
    countryFr: "République démocratique du Congo",
    countryEn: "Democratic Republic of the Congo",
  },

  whatsapp: {
    /** Numéro au format international, sans "+" ni espaces (utilisé par wa.me). */
    number: "243999215302",
    display: "+243 999 215 302",
  },

  /** Adresse e-mail publique affichée dans la section Contact. Laisser vide pour la masquer. */
  email: "balagiziisaac1@gmail.com",

  /** Liens vers vos profils. Laisser vide pour masquer un réseau. */
  socials: {
    linkedin: "",
    x: "",
    facebook: "",
    instagram: "",
    github: "",
  },
} as const;

export type SocialKey = keyof typeof site.socials;

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** URL publique du site (définir NEXT_PUBLIC_SITE_URL en production). */
export const siteUrl = resolveSiteUrl();

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const activeSocials = (Object.entries(site.socials) as [SocialKey, string][]).filter(
  ([, url]) => url.trim() !== "",
);
