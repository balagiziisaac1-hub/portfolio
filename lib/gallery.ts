import type { StaticImageData } from "next/image";

import heroPortrait from "@/public/images/IMG01.png";
import portraitStanding from "@/public/images/ma photo 1.jpeg";
import portraitBadge from "@/public/images/ma photo.jpeg";
import cockpitThumbsUp from "@/public/images/ma photo 01.jpeg";
import cockpitThumbsUpAlt from "@/public/images/ma photo 001.jpeg";
import onboardPeace from "@/public/images/ma photo 0001.jpeg";
import onboardHeadset1 from "@/public/images/ma photo 00001.jpeg";
import onboardHeadset2 from "@/public/images/ma photo 000001.jpeg";
import onboardHeadset3 from "@/public/images/ma photo 0000001.jpeg";
import onboardHeadset4 from "@/public/images/ma photo 00000001.jpeg";

import type { Locale } from "./i18n";

/**
 * Catégories de l'album. Une catégorie sans photo n'est pas affichée :
 * il suffit d'ajouter des photos avec la bonne catégorie pour qu'elle apparaisse.
 */
export const categories = [
  "aviation",
  "professional",
  "technology",
  "personal",
  "projects",
] as const;
export type Category = (typeof categories)[number];

type Localized = Record<Locale, string>;

export type Photo = {
  id: string;
  src: StaticImageData;
  category: Category;
  /** Légende courte affichée sous la photo et dans la visionneuse. */
  caption: Localized;
  /** Texte alternatif : décrit ce que l'on voit réellement sur la photo. */
  alt: Localized;
  featured?: boolean;
  /** Pixels to hide at the bottom of the original (e.g. a stray band left by an editing app). */
  cropBottom?: number;
};

/**
 * Pour ajouter une photo : la placer dans public/images, l'importer ci-dessus,
 * puis ajouter une entrée. Les légendes décrivent uniquement ce qui est visible.
 */
export const photos: Photo[] = [
  {
    id: "portrait-uniforme",
    src: portraitStanding,
    category: "professional",
    featured: true,
    caption: {
      fr: "En tenue professionnelle, badge au cou",
      en: "In professional attire, badge on lanyard",
    },
    alt: {
      fr: "Isaac Balagizi debout en chemise blanche à épaulettes, badge d'identification au cou et bracelet aux couleurs de la RDC",
      en: "Isaac Balagizi standing in a white shirt with epaulettes, an ID badge on a lanyard and a DRC-coloured bracelet",
    },
  },
  {
    id: "cockpit-pouce-leve",
    src: cockpitThumbsUp,
    category: "aviation",
    featured: true,
    caption: {
      fr: "Dans le cockpit, derrière l'équipage",
      en: "In the cockpit, behind the flight crew",
    },
    alt: {
      fr: "Isaac Balagizi avec un casque d'aviation, pouce levé, assis dans le cockpit d'un avion derrière les pilotes",
      en: "Isaac Balagizi wearing an aviation headset, giving a thumbs-up from the cockpit of an aircraft behind the pilots",
    },
  },
  {
    id: "a-bord-casque-victoire",
    src: onboardPeace,
    category: "aviation",
    featured: true,
    caption: {
      fr: "À bord, casque et micro en place",
      en: "On board, headset and mic on",
    },
    alt: {
      fr: "Selfie d'Isaac Balagizi à bord d'un avion, casque d'aviation avec micro et gilet haute visibilité, faisant le signe V",
      en: "Selfie of Isaac Balagizi on board an aircraft, wearing an aviation headset with mic and a high-visibility vest, making a peace sign",
    },
  },
  {
    id: "portrait-badge",
    src: portraitBadge,
    category: "professional",
    cropBottom: 8,
    caption: {
      fr: "Portrait, chemise de service et badge",
      en: "Portrait, service shirt and badge",
    },
    alt: {
      fr: "Portrait d'Isaac Balagizi en chemise blanche à épaulettes avec un badge professionnel sur cordon bleu",
      en: "Portrait of Isaac Balagizi in a white shirt with epaulettes and a professional badge on a blue lanyard",
    },
  },
  {
    id: "cockpit-pouce-leve-2",
    src: cockpitThumbsUpAlt,
    category: "aviation",
    caption: {
      fr: "Cockpit : vue sur le tableau de bord et le panneau supérieur",
      en: "Cockpit: view of the instrument and overhead panels",
    },
    alt: {
      fr: "Isaac Balagizi pouce levé dans le cockpit, avec le tableau de bord et le panneau supérieur de l'avion en arrière-plan",
      en: "Isaac Balagizi giving a thumbs-up in the cockpit, with the aircraft's instrument and overhead panels in the background",
    },
  },
  {
    id: "a-bord-casque-1",
    src: onboardHeadset1,
    category: "aviation",
    caption: {
      fr: "Casque de communication à bord",
      en: "Communication headset on board",
    },
    alt: {
      fr: "Isaac Balagizi assis à bord d'un avion, harnais attaché, avec un casque d'aviation et un micro",
      en: "Isaac Balagizi seated on board an aircraft, harness fastened, wearing an aviation headset and mic",
    },
  },
  {
    id: "a-bord-casque-2",
    src: onboardHeadset2,
    category: "aviation",
    caption: {
      fr: "Siège équipage, harnais attaché",
      en: "Crew seat, harness fastened",
    },
    alt: {
      fr: "Selfie vertical d'Isaac Balagizi à bord, casque d'aviation, gilet haute visibilité et harnais",
      en: "Vertical selfie of Isaac Balagizi on board, wearing an aviation headset, high-visibility vest and harness",
    },
  },
  {
    id: "a-bord-casque-3",
    src: onboardHeadset3,
    category: "aviation",
    caption: {
      fr: "Gilet haute visibilité et casque",
      en: "High-visibility vest and headset",
    },
    alt: {
      fr: "Isaac Balagizi à bord d'un avion avec casque d'aviation, micro et gilet haute visibilité jaune",
      en: "Isaac Balagizi on board an aircraft wearing an aviation headset, mic and a yellow high-visibility vest",
    },
  },
  {
    id: "a-bord-casque-4",
    src: onboardHeadset4,
    category: "aviation",
    caption: {
      fr: "À bord, prêt pour la communication",
      en: "On board, ready to communicate",
    },
    alt: {
      fr: "Isaac Balagizi assis à bord, casque d'aviation et micro devant la bouche, panneaux de l'appareil en arrière-plan",
      en: "Isaac Balagizi seated on board, aviation headset with the mic in front of his mouth, aircraft panels in the background",
    },
  },
];

/**
 * Photo principale : section d'accueil, données structurées (Person.image)
 * et image de partage social (voir lib/og.tsx). Elle ne fait pas partie de l'album.
 */
export const heroPhoto = heroPortrait;
/** Photo utilisée dans la barre latérale (cadrage buste). */
export const sidebarPhoto = portraitBadge;
export const sidebarPhotoCropBottom = 8;
