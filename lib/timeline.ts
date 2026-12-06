import type { Locale } from "./i18n";

type Localized = Record<Locale, string>;

export type TimelineEntry = {
  /** Période affichée, ex. "2023" ou "2022 – 2024". */
  period: string;
  title: Localized;
  description: Localized;
  kind: "education" | "experience" | "project" | "milestone";
  /**
   * Seules les étapes confirmées sont publiées en production.
   * Les étapes non confirmées apparaissent uniquement en développement
   * (avec un badge « À compléter ») pour servir de modèle.
   */
  confirmed: boolean;
};

/**
 * Chronologie du parcours. N'ajoutez ici que des dates et événements réels,
 * puis passez `confirmed` à `true`. Tant qu'aucune étape n'est confirmée,
 * la section « Parcours » est masquée du site publié.
 */
export const timeline: TimelineEntry[] = [
  {
    period: "AAAA",
    kind: "education",
    confirmed: false,
    title: { fr: "Formation (à compléter)", en: "Education (to complete)" },
    description: {
      fr: "Établissement, diplôme ou certification obtenue.",
      en: "Institution, degree or certification obtained.",
    },
  },
  {
    period: "AAAA",
    kind: "experience",
    confirmed: false,
    title: { fr: "Expérience en aviation (à compléter)", en: "Aviation experience (to complete)" },
    description: {
      fr: "Organisation, rôle et responsabilités réelles.",
      en: "Organisation, role and actual responsibilities.",
    },
  },
  {
    period: "AAAA",
    kind: "project",
    confirmed: false,
    title: { fr: "Projet numérique (à compléter)", en: "Digital project (to complete)" },
    description: {
      fr: "Objectif du projet et résultat obtenu.",
      en: "Project goal and outcome.",
    },
  },
];

export function visibleTimeline() {
  const showDrafts = process.env.NODE_ENV !== "production";
  return timeline.filter((e) => e.confirmed || showDrafts);
}
