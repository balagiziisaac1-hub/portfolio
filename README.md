# Portfolio — Isaac Balagizi

**ISAAC BALAGIZI · AVIATION | DIGITAL | INNOVATION**

Site personnel bilingue (français par défaut, anglais sur `/en`), construit avec Next.js 16 (App Router, Cache Components), React 19 et Tailwind CSS 4. Toutes les pages sont pré-générées en HTML statique.

## Démarrer

```bash
npm install
npm run dev     # http://localhost:3000 (développement)
npm run build   # build de production
npm run start   # sert le build de production
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| E-mail public, réseaux sociaux, WhatsApp, ville | `lib/site.ts` (un champ vide n'est pas affiché) |
| Tous les textes FR / EN | `lib/i18n/fr.ts` et `lib/i18n/en.ts` |
| Photos de l'album, légendes, textes alternatifs, catégories, « Featured Moments » | `lib/gallery.ts` |
| Chronologie « Parcours » | `lib/timeline.ts` |

### Ajouter une photo

1. Copier le fichier dans `public/images/`.
2. Dans `lib/gallery.ts`, l'importer en haut du fichier, puis ajouter une entrée dans `photos` avec sa catégorie (`aviation`, `professional`, `technology`, `personal`, `projects`), sa légende et son texte alternatif en FR et en EN. Mettre `featured: true` pour la mettre en avant (3 maximum).

Une catégorie sans photo n'apparaît pas dans les filtres. Les miniatures AVIF/WebP, les tailles adaptées à chaque écran et le flou de chargement sont générés automatiquement.

### Compléter la chronologie

Les étapes de `lib/timeline.ts` sont des modèles marqués `confirmed: false` : elles sont visibles uniquement en développement, avec un badge « À compléter ». Remplacer par des dates et événements réels puis passer `confirmed: true`. Tant qu'aucune étape n'est confirmée, la section « Parcours » et son lien de menu sont masqués sur le site publié.

## Mise en ligne

Copier `.env.example` en `.env.local` (ou renseigner les variables chez l'hébergeur) :

- `NEXT_PUBLIC_SITE_URL` : **obligatoire en production**, l'URL définitive (ex. `https://isaacbalagizi.com`). Elle sert aux balises canonical, hreflang, au `sitemap.xml`, au `robots.txt` et aux images de partage.
- `RESEND_API_KEY` + `CONTACT_TO_EMAIL` : activent l'envoi du formulaire de contact par e-mail. Sans elles, le formulaire propose d'envoyer le message sur WhatsApp.
- `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` : codes de vérification de propriété.

### Référencement (Google, Bing)

Déjà en place : titre et description par langue, balises canonical et hreflang (FR, EN, x-default), Open Graph et Twitter Cards avec image générée, données structurées Schema.org (`Person`, `ProfilePage`, `WebSite`), `sitemap.xml`, `robots.txt`, manifeste et icônes.

Après la mise en ligne :

1. **Google Search Console** : ajouter le domaine, choisir la vérification « Balise HTML », copier la valeur dans `GOOGLE_SITE_VERIFICATION`, redéployer, valider, puis soumettre `https://votre-domaine/sitemap.xml`.
2. **Bing Webmaster Tools** : idem avec `BING_SITE_VERIFICATION` (ou import direct depuis Search Console).
3. Ajouter vos profils (LinkedIn, etc.) dans `lib/site.ts` : ils alimentent le champ `sameAs` des données structurées, ce qui aide les moteurs à relier votre nom à vos profils.

L'indexation prend généralement de quelques jours à quelques semaines ; aucun classement n'est garanti.

## Performance et accessibilité

- Images AVIF puis WebP, servies à la bonne taille, chargées en différé avec flou de prévisualisation ; seule la photo d'accueil est prioritaire.
- Une seule police variable auto-hébergée, aucune bibliothèque d'interface ni d'animation : les icônes sont en SVG inline et les animations au défilement sont en CSS pur.
- Les animations sont désactivées si le système demande de réduire les animations.
- Navigation clavier complète, visionneuse en `<dialog>` natif (Échap, flèches, focus restauré).

## Structure

```
app/(fr)/            page d'accueil française (/) et son layout <html lang="fr">
app/(en)/en/         page anglaise (/en) et son layout <html lang="en">
app/actions/         action serveur du formulaire (anti-spam : champ piège, délai minimal, limite par IP)
components/sections/ sections de la page (accueil, à propos, album, vision…)
components/gallery/  album photo et visionneuse plein écran
lib/                 données et configuration (site, traductions, galerie, chronologie, SEO)
```
