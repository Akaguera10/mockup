# Import du projet DSSY Black Crown Shop

Ce dossier contient le code source du projet Lovable **DSSY Black Crown Shop**
(boutique e-commerce mono-produit, streetwear sombre/gothique), rapatrié depuis
Lovable dans ce dépôt.

- **Éditeur Lovable** : https://lovable.dev/projects/0cc9549e-6922-4527-a878-d2e8024850d2
- **Preview** : https://id-preview--0cc9549e-6922-4527-a878-d2e8024850d2.lovable.app
- **Stack** : TanStack Start · TypeScript · React 19 · Tailwind CSS v4 · shadcn/ui

## Ce qui a été importé

- Toute la config (`package.json`, `tsconfig.json`, `vite.config.ts`, `eslint`, `prettier`, `components.json`…)
- Tout le code applicatif « custom » :
  - `src/routes/` — pages (`index`, `produit`, `sitemap.xml`) + shell (`__root`)
  - `src/components/` — Header, Hero, ProductBuyBox, CartDrawer, Lookbook, Faq, Newsletter, SocialProof, WhyDssy, Footer, AnnouncementBar, DssyLogo (SVG), Reveal
  - `src/lib/` — cart (panier persistant localStorage), product, utils, gestion d'erreurs
  - `src/hooks/`, `src/styles.css` (design system DSSY), `src/server.ts`, `src/start.ts`, `src/router.tsx`
- `src/components/ui/accordion.tsx` (seul primitif shadcn/ui réellement utilisé, dans la FAQ)

## Ce qui reste à récupérer manuellement

L'API texte de Lovable ne permet pas de télécharger les fichiers **binaires**.
À exporter depuis l'éditeur Lovable (ou via `git clone` du repo Lovable connecté) :

- `public/favicon.ico`
- `src/assets/tee-front.jpg`
- `src/assets/tee-detail.jpg`
- `src/assets/tee-sleeve.jpg`
- `src/assets/look-1.jpg` … `look-4.jpg`

Les **~59 autres primitives shadcn/ui** (`src/components/ui/*.tsx` : button, dialog,
drawer, select, etc.) ne sont pas importées ici car elles ne sont pas utilisées par
le code de l'app et sont des composants standard, régénérables au besoin via
`npx shadcn@latest add <composant>`.

## Lancer en local

```sh
cd dssy-black-crown-shop
npm i     # ou bun install
npm run dev
```
