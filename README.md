# Kairos Atlas

Plateforme de découverte d'opportunités éducatives internationales : bourses, stages, compétitions, fellowships, programmes d'échange et plus, dans plus de 50 pays. Le site est bilingue (anglais / français).

- **Domaine de production :** https://kairosatlas.org
- **Hébergement et backend :** Wix Headless (Wix-managed)
- **Origine :** projet initialement généré avec Lovable (Lovable Cloud / Supabase), migré vers Wix en décembre 2026.

## Fonctionnalités

- Accueil avec opportunités mises en avant et dernières opportunités publiées
- Catalogue filtrable : mot-clé, type, pays, profil, domaine d'études, financement ; tri par nouveauté, échéance ou popularité
- Fiche détaillée par opportunité, avec opportunités liées et partage
- Comptes membres : e-mail / mot de passe (avec reCAPTCHA) et connexion Google
- Favoris personnels (« Saved »), visibles uniquement par leur propriétaire
- Interface traduite EN / FR (routes préfixées `/en/...` et `/fr/...`)
- Page « Matcher » (fonctionnalité à venir)

## Stack technique

| Couche | Outils |
|---|---|
| Frontend | React 18, TypeScript, Vite, React Router 6 |
| UI | Tailwind CSS, shadcn/ui (Radix), Lucide, Framer Motion |
| Données | TanStack Query, Wix Data (`@wix/data`) |
| Authentification | Wix Members via `@wix/sdk` (OAuthStrategy), reCAPTCHA Enterprise |
| Hébergement | Wix Headless, déployé avec la Wix CLI |

## Prérequis

- Node.js 24.22.1 ou plus récent
- Un accès au projet Wix Headless « Kairos Atlas »
- npm (le projet utilise `package-lock.json`)

## Installation

```bash
git clone <url-du-depot>
cd kairos-atlas
npm install
```

Créer un fichier `.env.local` à la racine (il n'est pas versionné) :

```
VITE_WIX_CLIENT_ID=<appId de wix.config.json>
```

Le client ID est public : il identifie le client Headless et peut figurer dans le code du navigateur. Aucune clé API ne doit être placée dans ce fichier.

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement sur http://localhost:8080 |
| `npm run build` | Build de production : site dans `dist/client`, serveur de repli dans `dist/server` |
| `npm run preview` | Sert le build localement |
| `npm run lint` | ESLint |
| `npm run test` | Tests Vitest |
| `npx wix preview` | Déploie le build sur une URL de prévisualisation Wix |
| `npx wix release` | Met en production sur Wix |

`wix preview` et `wix release` envoient le contenu de `dist/client` et `dist/server` sans compiler : lancer `npm run build` avant chaque déploiement.

L'hébergement Wix ne sert un fichier que sous son nom exact. Le petit serveur généré par `scripts/build-server.mjs` (format Cloudflare Workers) renvoie l'application pour toute adresse sans extension (`/en/opportunities/<id>`, `/auth/callback`…), ce qui permet d'ouvrir ou de recharger n'importe quelle page.

## Structure

```
src/
├── App.tsx                 Routes (/:lang/*, /auth/callback)
├── lib/
│   ├── wix.ts              Client Wix (SDK, tokens, ID des collections)
│   ├── opportunities.ts    Type Opportunity, mapper toOpportunity(), requêtes CMS
│   ├── auth-context.tsx    Connexion e-mail, Google, inscription, déconnexion
│   ├── saved-context.tsx   Favoris du membre
│   ├── i18n.tsx            Traductions EN / FR et métadonnées SEO par route
│   └── data.ts             Catégories, pays, domaines d'études
├── pages/                  Index, Opportunities, OpportunityDetail, SavedOpportunities,
│                           Auth, AuthCallback, About, OpportunityMatcher, NotFound
└── components/             Navbar, Footer, OpportunityCard, FilterPanel, ui/ (shadcn)
scripts/build-server.mjs    Génère le serveur de repli (dist/server/entry.mjs)
.github/workflows/deploy.yml Déploiement automatique (push sur main, chaque nuit, manuel)
wix.config.json             Lien avec le projet Wix (appId, siteId, dossiers client et serveur)
```

## Configuration Wix

### Collections CMS

| Collection (ID exact) | Contenu | Permissions |
|---|---|---|
| `Opportunities` | Les opportunités : `title`, `organization`, `description`, `country`, `location`, `deadline` (date), `fundingType`, `opportunityTypes` / `eligibility` / `fieldOfStudy` (tags), `benefits` / `requirements` / `applicationSteps` (listes), `applicationUrl`, `featured`, `popularity`, `publishedAt` | Lecture : tout le monde. Écriture : admin |
| `SavedOpportunities` | Favoris : `opportunity` (référence vers `Opportunities`) | Création : membre. Lecture, modification, suppression : membre auteur |

Le contenu se gère depuis le tableau de bord Wix (CMS). Les identifiants des collections et les clés des champs sont utilisés tels quels par le code : ne pas les renommer.

### Authentification

- **Adresses de retour autorisées** (Paramètres de Headless → Headless clients → Settings → *Allowed authorization redirect URIs*) : déclarer `/auth/callback` pour chaque environnement :
  - `http://localhost:8080/auth/callback`
  - `<URL de prévisualisation>/auth/callback`
  - `https://kairosatlas.com/auth/callback`
- **Google** : activé par le code (`idp: "google"`), aucun réglage supplémentaire dans le tableau de bord.
- **reCAPTCHA** : réglé dans Paramètres des membres du site → Sécurité d'inscription et de connexion. Le formulaire envoie un jeton invisible et affiche la case à cocher si Wix l'exige.

## Déploiement

```bash
npm run build
npx wix preview   # vérification sur l'URL de prévisualisation
npx wix release   # mise en production
```

Après chaque nouveau domaine ou URL de prévisualisation, l'ajouter aux adresses de retour autorisées, sinon la connexion Google échoue.
