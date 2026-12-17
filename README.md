# Portfolio — Souhila Leila Azzouz

Site statique Astro, hébergé sur Cloudflare Pages. Formulaire de contact : fonction Cloudflare `functions/api/contact.js` (envoi via Resend).

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement (http://localhost:4321) |
| `npm run build` | construit le site dans `dist/` |
| `npm run preview` | sert `dist/` (http://localhost:4322) |
| `npx wrangler@3 pages dev dist` | teste aussi la fonction du formulaire (port 8788) |
| `npx wrangler@3 pages deploy dist --project-name souhila-azzouz --branch main` | mise en ligne |

## Structure

- Accueil (`/`) : scène plein écran, les catégories défilent en carrousel.
- Catégories (`/categories/<id>/`) : même scène avec les projets de la catégorie.
- Projets (`/projets/<slug>/`) : mur de captures à faire glisser, visionneuse et panneau « Infos du projet ».
- `/a-propos/` et `/contact/` : pages classiques.

## Modifier le contenu

- Projets et catégories : `src/data/projets.ts` (textes, technologies, captures, liens).
- Cartes et textes des catégories : `src/data/scenes.ts`.
- Coordonnées, LinkedIn, CV : `src/data/site.ts` (`linkedin: ''` → coller l'adresse pour l'afficher partout).
- Compétences, formation : `src/pages/a-propos.astro`.
- CV : remplacer `public/cv-souhila-leila-azzouz.pdf`.

## Captures

- Les captures brutes sont dans `captures-brutes/` (non publiées). `node scripts/images.mjs` les convertit en WebP dans `public/img/` et met à jour `src/data/images.json`.
- SuperettePOS et MaliyaNet : captures faites sur des bases de **démonstration** (données fictives), jamais sur les données d'un client.
- Invitation de mariage : copie avec noms, date et lieu **fictifs** dans `public/demos/invitation/`.

## Formulaire de contact

Variables à créer dans Cloudflare → projet Pages → Settings → Variables and secrets :

- `RESEND_API_KEY` (secret) : clé API créée sur resend.com
- `CONTACT_TO` : adresse qui reçoit les messages
- `CONTACT_FROM` (facultatif) : expéditeur, par défaut `Portfolio <onboarding@resend.dev>`

Protections : champ piège invisible, délai minimum de 3 s, même origine uniquement, longueurs limitées, texte échappé.

## Vérifications

Avec le serveur preview lancé (`npm run preview`) :

- `node scripts/tests-v2.mjs` : menu, navigation, carrousel, mur, visionneuse, panneau, Lumières. Avec `BASE=https://souhila-azzouz.pages.dev` devant, teste le site en ligne.
- `node scripts/capture-page.mjs a-propos/ nom m` : capture d'une page (`m` = téléphone, `d` = ordinateur).
