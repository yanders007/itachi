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

Les visuels des chapitres sont référencés sous `/manus-storage/...` (stockage
de la plateforme Manus). Hors de cette plateforme, les images absentes sont
masquées proprement par le composant `BrokenSafeImage` (fallback sans casse).
Pour un hébergement autonome, déposer les fichiers dans `client/public/` et
adapter les chemins dans `client/src/pages/Home.tsx`.

## Structure

- `client/src/pages/Home.tsx` — la séquence cinématique complète
- `client/src/components/ui/` — bibliothèque shadcn/ui
- `server/index.ts` — serveur statique Express
- `ideas.md` / `todo.md` — direction artistique et checklist de révision
