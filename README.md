# Itachi — Shadow of the Crows

Expérience web cinématique au scroll : un mémorial interactif en huit chapitres
(« The Back », « Rain and Crows », « Three Tomoe », « The Mangekyō Opens »…)
avec éclairs procéduraux, particules de tempête, parallaxe et support du
`prefers-reduced-motion`.

## Stack

- **Client** : React 19 + Vite 7 + TypeScript, Tailwind CSS, shadcn/ui (Radix), framer-motion
- **Serveur** : Express (sert le build statique + fallback SPA)

## Lancer

```bash
pnpm install
pnpm dev        # développement (Vite)
pnpm check      # vérification TypeScript
pnpm build      # build de production (client + serveur)
pnpm start      # sert le build (NODE_ENV=production)
```

## Variables d'environnement

Voir `.env.example` :

- `VITE_ANALYTICS_ENDPOINT` / `VITE_ANALYTICS_WEBSITE_ID` — analytics Umami (optionnel)
- `PORT` — port du serveur Express (défaut 3000)

## Assets

Le code ne dépend d'aucune plateforme : Vite + React standard, aucun plugin
propriétaire. Les visuels des chapitres sont encore référencés sous
`/manus-storage/...` (ancien stockage Manus) ; hors de cette plateforme,
`BrokenSafeImage` bascule sur le visuel local `client/public/assets/fallback.svg`.
Pour rapatrier les vrais visuels : déposer les 17 fichiers dans
`client/public/assets/` et adapter les chemins dans `client/src/pages/Home.tsx`
(remplacer `/manus-storage/` par `/assets/`).

## Structure

- `client/src/pages/Home.tsx` — la séquence cinématique complète
- `client/src/components/ui/` — bibliothèque shadcn/ui
- `server/index.ts` — serveur statique Express
- `ideas.md` / `todo.md` — direction artistique et checklist de révision
