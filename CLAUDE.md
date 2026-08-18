# Atelier — Studio de design & stylisme de costumes

> Document de passation. Une session Claude qui reprend ce repo doit lire ceci en entier avant de coder.
> Langue de l'interface et des échanges : **français**. Garder ce ton (marque de tailleur classique et élégante).

---

## 1. Vision du produit

Application web de **design de mode / stylisme de costumes** pour une marque classique et élégante.
Double usage : outil de **création stylistique** ET outil de **transmission technique** vers les ateliers/fournisseurs.
Utilisateurs cibles : stylistes, créateurs (non-développeurs). Priorité au **prototypage visuel rapide**, pas à la précision de patronage.

L'app combine **3 moteurs** (inspirés de 3 apps de référence fournies par l'utilisateur) :

| Moteur | Réf. | État |
|---|---|---|
| **Studio 3D** — vêtement en volume, pivot 360°, changement couleur/matière en direct, rendu HD | *3dmockups* | ✅ fonctionnel |
| **Croquis 2D** — dessin main levée sur silhouette, bibliothèque de points de couture, modes Dessin/Technique | *Fashiondraw* | ✅ fonctionnel |
| **Générer IA** — upload image de référence → Placement/Matériau/Détails → génération + historique | app *LOOK* | ⏳ interface maquettée, **backend à brancher** |

Bibliothèques transverses partagées par les 3 moteurs : silhouettes, pièces par catégorie, matières, colorways.

Historique complet de la genèse du projet : voir la conversation initiale (itération « maquette atelier » rejetée, puis 4 vidéos de référence → architecture 3 moteurs).

---

## 2. État actuel du code

**Tout tient dans un seul fichier : `studio-3d.html`** (HTML + CSS + JS, autonome). C'est volontaire à ce stade (prototype, facile à ouvrir/partager). Une refonte multi-fichiers / build n'est PAS souhaitée tant que ce n'est pas nécessaire.

À la racine du repo, également : **14 modèles `.glb`** (vêtements réels, tous **compressés Draco**) fournis par l'utilisateur. Ce sont les modèles chargés par le Studio 3D.

### Ce qui marche
- **Studio 3D** : charge les vrais `.glb`, recentre/cadre auto, rotation 360° (OrbitControls) + auto-rotation, toggles fil-de-fer et HD, reflets via RoomEnvironment, ombre de contact. Clic sur une matière → recolore le modèle + met à jour la fiche technique. Colorways → change la teinte. Export **PNG** (capture 3D) et **fiche PDF** imprimable.
- **Croquis 2D** : crayon / feutre / gomme, tracé lissé, épaisseur, palette 12 couleurs, modes Dessin/Technique, **8 points de couture** dessinés le long du tracé (trait, droit, surjet, zigzag, sellier, croix, feston, chaînette) avec mini-aperçu, **silhouettes** de gabarit (buste tailleur, ligne robe, aucune) avec lignes de construction, fond papier-patron, undo/redo/clear, export PNG. Moteur canvas 2D pur, **aucune dépendance externe**.
- **Générer IA** : interface complète mais **inerte** (upload, champs Placement/Matériau/Détails, historique). Bouton « Générer » désactivé.

### Limites connues / dette
- Le Studio 3D dépend de **CDN** (three.js via jsdelivr, décodeur Draco via gstatic, Google Fonts). Sans internet → un watchdog affiche un message clair au lieu d'un spinner infini. Le Croquis 2D, lui, marche hors-ligne.
- Le **recolorage 3D** applique la couleur de la matière par-dessus la texture d'origine du `.glb` (multiplie). Sur les modèles très texturés, le rendu peut être « muddy ». Améliorable (masques, zones sélectionnables).
- Les silhouettes 2D sont des tracés vectoriels simples, pas des vraies silhouettes mode 9-têtes multi-poses (prévu dans la vision d'origine).
- Le mode IA n'a **pas** de backend.
- Pas encore d'export « fichier éditable » (sauvegarde/chargement d'un projet) — seulement PNG/PDF.

---

## 3. Comment lancer / tester

**Toujours servir en HTTP** (pas `file://`) — sinon les modules ES et le chargement des `.glb` sont bloqués par CORS.

```bash
cd <dossier du repo>          # studio-3d.html doit être dans le même dossier que les .glb
python3 -m http.server
# ouvrir http://localhost:8000/studio-3d.html
```

Le Studio 3D a besoin d'un accès internet (CDN). Le Croquis 2D fonctionne même hors-ligne.

### Vérification automatisée (Playwright / Chromium)
L'environnement de dev web Claude est **coupé des CDN**, donc le rendu 3D ne peut pas y être testé. Deux techniques utilisées jusqu'ici, réutilisables :
1. **Test du moteur 2D hors-ligne** : extraire le bloc JS « 2D SKETCH STUDIO » + le markup du rail dans une page autonome, la servir en HTTP local, piloter la souris (Playwright) pour dessiner, vérifier undo/redo, pixels d'encre, export PNG. (N'a aucune dépendance CDN.)
2. **Captures de l'app stylée hors-ligne** : copier `studio-3d.html`, remplacer l'importmap par des **stubs three.js locaux** (classes no-op exportant les symboles utilisés) et servir en HTTP. Le module boote, tout le chrome + le mode 2D se rendent réellement ; seule la scène 3D reste vide (pas de vrai three). Utile pour screenshots du Croquis 2D et de l'IA.

Sur l'ordi de l'utilisateur (accès CDN normal), le 3D se rend pour de vrai — pas besoin de stubs.

---

## 4. Carte du code (`studio-3d.html`)

Repères de recherche (les sections sont commentées en majuscules dans le fichier) :

- **CSS** : tokens de thème dans `:root` (palette atelier : ivoire `--ivory`, charbon `--charcoal`, marine `--navy`, laiton `--brass`). Polices : Fraunces (serif), Inter (sans), IBM Plex Mono (mono).
- **Header** : sélecteur des 3 modes (`#modes`), pill « Maillage », bouton « Recadrer ».
- **`main`** : grille 3 colonnes — gauche (bibliothèque pièces + matières), centre (`.stage`), droite (fiche technique).
- **`.stage`** contient : `<canvas id="view">` (3D), le bandeau **Colorways**, et deux panneaux plein écran superposés : `#ph-sketch` (Croquis 2D) et `#ph-ai` (Générer IA), affichés via la classe `.show`.
- **JS `<script type="module">`** :
  - `importmap` → three@0.160 (jsdelivr) + addons. **Ne pas** downgrader sans raison.
  - Bloc `DATA` : `GARMENTS` (catalogue des .glb + nom + catégorie), `ICONS`, `MATERIALS` (9 matières : couleur, rugosité, sheen + fiche technique), `COLORWAYS`.
  - `THREE.JS SETUP` : renderer, scène, caméra, OrbitControls, RoomEnvironment, lumières, sol receveur d'ombre.
  - `LOADER` : GLTFLoader + DRACOLoader (décodeur gstatic 1.5.7). `loadGarment(g)` charge, recentre, met à l'échelle, cadre la caméra.
  - `MATERIAL / COLOR APPLICATION` : `applyMaterial`, `applyColor`, `setWireframe`, `updateFiche`.
  - `BUILD UI`, `TOOLBAR`, `MODE SWITCHER`, `EXPORT` (PNG + fenêtre d'impression PDF).
  - `2D SKETCH STUDIO` : moteur canvas complet — `STITCHES`, `resample`, `drawSmooth`, `drawStitch` (motifs), `drawSilhouette`, `rebuildBase`/`paint` (couche committée cachée pour un dessin fluide), pointer events, undo/redo, build du rail.
  - Watchdog de connectivité + `window.__ATELIER_OK`.

### Où éditer pour les tâches courantes
- **Ajouter/retirer un vêtement** : tableau `GARMENTS` (mettre le nom exact du fichier `.glb`, y compris espaces ; l'app fait le `encodeURIComponent`). 14 `.glb` existent, 12 sont exposés (doublons écartés).
- **Ajouter une matière** : tableau `MATERIALS` (couleur + `rough`/`sheen` + champs de fiche).
- **Ajouter un point de couture** : tableau `STITCHES` + un `else if(id==='...')` dans `drawStitch`.
- **Ajouter une silhouette 2D** : une branche dans `drawSilhouette` + une `<option>` du `<select id="skSilhouette">`.

---

## 5. Feuille de route (prochaines couches, par priorité suggérée)

1. **Brancher le mode Générer IA** — l'UI est prête. Câbler `#ph-ai` sur une vraie API de génération d'images (ex. envoyer image de référence + placement/matériau/détails → afficher le résultat + l'empiler dans l'historique `.ia-hist`). Décision produit à prendre : quel service, où mettre la clé (backend requis — pas de clé en clair dans le HTML).
2. **Studio 3D — logo/print sur le vêtement** (comme la vidéo *3dmockups*) : upload d'une image → appliquée en texture/décalque sur le maillage, position/échelle réglables.
3. **Studio 3D — fond/environnement 360°** : upload d'une image équirectangulaire comme `scene.background` + `environment`.
4. **Recolorage 3D par zones** : sélection de parties du vêtement (col, corps, doublure) plutôt que couleur globale.
5. **Silhouettes mode complètes** (H/F, 9 têtes, poses face/3-4/profil/marche) pour le Croquis 2D.
6. **Sauvegarde/chargement de projet** (JSON éditable) — la vision d'origine demandait un « fichier éditable pour retouches », pas encore fait.
7. **Enrichir les bibliothèques** (plus de matières, plus de types de pièces : chemises, manteaux…).

---

## 6. Conventions & git

- **Interface et commits pertinents en français** pour l'UI ; messages de commit en anglais concis (comme l'historique existant).
- **Palette & typo** : garder l'esthétique atelier (voir tokens `:root`). Ne pas introduire de framework CSS.
- **Pas de dépendance lourde** ni de build sans nécessité ; rester sur le fichier unique tant que possible.
- **Branche de travail** : `claude/atelier-studio-3d-to7p54`. Committer et pousser dessus (`git push -u origin claude/atelier-studio-3d-to7p54`). Ne pas pousser sur `main` sans autorisation explicite.
- Ne pas ouvrir de PR sauf demande explicite de l'utilisateur.

---

## 7. Reprise rapide (checklist nouvelle session)

1. `python3 -m http.server` puis ouvrir `studio-3d.html` — vérifier les 3 modes.
2. Confirmer avec l'utilisateur la prochaine couche (défaut : mode Générer IA, cf. §5).
3. Éditer `studio-3d.html` (repères §4), tester (§3), committer sur la branche (§6).
