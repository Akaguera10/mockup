# Atelier — Passation complète (graine de régénération)

> **But de ce document.** Tout regrouper au même endroit — la genèse du projet, la conversation de développement mot pour mot (ce que l'utilisateur a demandé + ce que Claude a fait), l'état final livré, et le code du dernier studio — pour qu'une session **Claude Code** ouverte sur l'ordinateur de l'utilisateur puisse reprendre le travail ou tout régénérer sans rien perdre du contexte.
>
> Langue du projet : **français**. Marque : tailleur classique et élégant.
> Branche de travail : `claude/atelier-studio-3d-to7p54`.
>
> Voir aussi `CLAUDE.md` (résumé opérationnel court, lu automatiquement par Claude Code) et `README.md`.
> Le code décrit ici vit dans **`studio-3d.html`** à la racine du repo. Sa source intégrale est aussi recopiée en **Annexe A** de ce document, pour que ce fichier soit autonome.

---

## Partie 1 — Genèse du projet (récapitulatif fourni par l'utilisateur)

*Ce bloc est le récapitulatif d'origine tel que fourni au démarrage. Il retrace le brief, l'itération rejetée, les 4 vidéos de référence et l'architecture cible.*

### 1.1 Brief initial

Créer une application web de design de mode et stylisme de costumes, destinée à une marque de vêtements classique et élégante. Double usage : outil de création stylistique **et** outil de transmission technique vers les ateliers/fournisseurs.

**Rôle demandé à Claude** : designer produit senior, double expertise front-end (React) et stylisme technique de costumes.

Fonctionnalités demandées dès le départ :
1. **Bibliothèque de silhouettes de base** — homme/femme, proportions mode (9 têtes), plusieurs poses (face, 3/4, profil, marche)
2. **Éditeur de composants modulaires** — chaque élément du costume (veste, revers, col, boutons, poches, pantalon, épaulettes) en calque indépendant, déplaçable
3. **Bibliothèque de matières** — swatches de textures en un clic (lin, laine, coton, soie, cachemire…), rendu visuel différencié selon la matière
4. **Palette de couleurs / colorways** — variantes de teintes sur un même croquis
5. **Annotations techniques** — zone de notes (mesures, type de couture, composition matière) pour transmission atelier
6. **Export** — PDF/PNG pour présentation, fichier éditable pour retouches

Contraintes : interface intuitive pour non-développeurs ; priorité à la rapidité de prototypage visuel plutôt qu'à la précision de patronage ; architecture évolutive vers d'autres vêtements.

### 1.2 Itération 1 — Maquette atelier (rejetée)

Proposition : React + react-konva + Zustand + jsPDF, modèle `Project > Pieces > Layers`. Layout 3 colonnes, esthétique atelier (ivoire/charbon/marine/laiton, Fraunces + Inter + IBM Plex Mono, fond papier-patron). **Verdict utilisateur : « C'est pas du tout ça »**, sans précision. Fichier généré : `maquette-atelier.html`.

### 1.3 Clarification — 4 vidéos de référence

| Vidéo | App identifiée | Ce qu'elle montre |
|---|---|---|
| `v0f044gc…` | **Fashiondraw** (vs Procreate) | Dessin de mode à main levée sur tablette + bibliothèque de points de couture (surjet, zigzag, point sellier…), modes "Drawing"/"Technical" |
| `v09044g4…` | **3dmockups** | Studio 3D : t-shirt en volume, rotation 360° souris, panneau Couleur/Éditer/Fond/Rotation/HD, application de logo/print sur le vêtement, upload image 360° comme environnement |
| `v24044gl…` | App **"LOOK"** | Génération **par IA** depuis une image de référence : upload photo → "Placement" → "Matériau" → "Détails" → génération sur silhouette technique + historique de variantes |
| `ScreenRecording…` | Affinity Designer | Travail perso de logos — hors sujet, écarté |

**Demande explicite** : vouloir **toutes** les fonctionnalités des 3 apps, combinées, avec pivotement 3D disponible partout.

### 1.4 Architecture cible — 3 moteurs combinés

1. **Studio 3D** — vêtement en volume, pivot 360°, couleur/matière en direct, rendu HD
2. **Éditeur technique 2D** — croquis, points de couture, modes Dessin/Technique, fiche atelier
3. **Moteur IA référence → rendu** — upload réf, placement/matériau/détails, génération + historique

Bibliothèques transverses : silhouettes, composants par catégorie, matières, colorways.

Avertissement posé : tout construire = plusieurs mois. Approche : poser une base unifiée fonctionnelle, puis empiler les couches une à une.

### 1.5 Prototype initial (avant cette session)

Un premier `studio-3d.html` existait avec une veste en **formes primitives** (cylindres/tore), rotation 360°, matières, colorways, fiche technique, sélecteur de mode (2D/3D/IA pas encore câblés), Three.js r128 via cdnjs. Décision alors en attente : (1) brancher un vrai modèle `.glb`, ou (2) câbler le mode Croquis 2D.

---

## Partie 2 — Conversation de développement (cette session, mot pour mot)

*Convention : « **UTILISATEUR** » = message exact de l'utilisateur ; « **CLAUDE (actions)** » = ce que Claude a fait/produit, fidèlement résumé.*

### Contexte de départ

La session s'ouvre sur le repo `akaguera10/mockup` contenant uniquement `README.md` (« # mockup ») et **14 fichiers `.glb`** (vêtements réels, tous compressés **Draco**), plus le récapitulatif de la Partie 1. Aucun `.html` n'était encore committé.

Liste des 14 `.glb` :
`balenciaga_hoodie-v1.glb`, `classic_black_flame_hoodie-v3.glb`, `dickies_long_sleeve_shirt 2.glb`, `free_jacket-v1.glb`, `free_shirt_rolled_up_sleeves2-v1.glb`, `hoodie2-v1.glb`, `long_dress_with_one_long_sleeve-v1.glb`, `long_sleeve_t-_shirt-v1.glb`, `oversized_hoodie-v2.glb`, `oversized_hoodie-v3.glb`, `shirt_with_long_sleeves-v1.glb`, `short_sleeve_polo-v1.glb`, `short_sleeve_t-_shirt-v1 2.glb`, `short_sleeve_t-_shirt-v1.glb`.

**CLAUDE (actions).** Interprété l'upload des 14 `.glb` comme la réponse à la décision en attente (= option 1 : brancher de vrais modèles 3D). Vérifié que **tous les `.glb` sont compressés Draco** (donc `DRACOLoader` obligatoire). Construit un **Studio 3D fonctionnel** dans un `studio-3d.html` autonome :
- `GLTFLoader` + `DRACOLoader` (décodeur gstatic 1.5.7) ; three@0.160 via importmap jsdelivr.
- Bibliothèque de pièces (12 modèles curés, groupés par catégorie : Vestes, Chemises, Polos & T-shirts, Sweats, Robes) ; clic → charge, recentre, cadre auto.
- 9 matières (laine, flanelle, lin, coton, soie, velours, cachemire, tweed, denim) → recolorent le modèle (PBR : rugosité/sheen) + pilotent la fiche technique.
- Bande Colorways (12 teintes) qui écrase la couleur en gardant la finition.
- Rotation 360° (OrbitControls) + auto-rotation ; toggles fil-de-fer et HD ; RoomEnvironment (reflets) + ombre de contact.
- Fiche technique dynamique (composition, grammage, armure, tombé, entretien, reco couture) + annotations libres.
- Export PNG (capture 3D) + fiche PDF imprimable.
- En-tête 3 modes (Croquis 2D / Studio 3D / Générer IA) ; 2D et IA = placeholders clairement étiquetés.
- Watchdog de connectivité (message clair si CDN injoignable au lieu d'un spinner infini).
- Vérifié le rendu du chrome via Playwright (le CDN étant coupé dans l'environnement Claude, la scène 3D ne s'y affiche pas — mais tout le reste oui). Committé + poussé.

---

### UTILISATEUR
> French
> Claude

**CLAUDE (actions).** Confirmé qu'on continue en français. Récap de l'état (Studio 3D livré) et proposé deux pistes : (1) câbler le Croquis 2D, (2) peaufiner le Studio 3D (logo/print, fond 360°).

---

### UTILISATEUR
> Genere moi ça mon gars

**CLAUDE (actions).** Interprété comme « construis la couche suivante » → a généré le **mode Croquis 2D** (2ᵉ moteur), tout en client-side, sans nouvelle dépendance, en remplaçant le placeholder par un module fonctionnel dans `studio-3d.html` :
- Dessin main levée : **crayon / feutre (translucide) / gomme**, tracé lissé (quadratique), épaisseur réglable, palette 12 couleurs.
- Modes **Dessin / Technique**.
- **Bibliothèque de 8 points de couture** rendus le long du tracé, avec mini-aperçu : trait continu, point droit, surjet, zigzag, point sellier, point de croix, point de feston, chaînette.
- **Silhouettes de gabarit** (buste tailleur, ligne robe, aucune) avec lignes de construction (milieu-devant, taille, coutures princesse).
- Fond papier-patron quadrillé ; couche committée cachée pour un dessin fluide ; undo / redo / clear ; export PNG.
- Vérifié en headless (sans CDN) : construction des points + aperçus, rendu des tracés, undo/redo, export PNG — zéro erreur. Committé + poussé.

---

### UTILISATEUR
> Montre moi mon logiciel modifié

**CLAUDE (actions).** Rappelé honnêtement que le rendu 3D réel n'est pas visible dans l'environnement Claude (CDN coupé). Pour montrer l'app **stylée** hors-ligne : créé des **stubs three.js locaux** (classes no-op), remplacé l'importmap dans une copie, servi en HTTP, et capturé les **3 modes** via Playwright :
- **Croquis 2D** — capture réelle et fonctionnelle (silhouette buste + col dessiné + point sellier + surjet).
- **Générer IA** — maquette de l'interface cible (upload réf, Placement/Matériau/Détails, historique).
- **Studio 3D** — chrome complet (la scène reste vide hors-ligne).
En passant, corrigé un vrai bug : l'overlay de chargement 3D (z-index) interceptait les clics des modes 2D/IA → désormais masqué hors mode Studio. Envoyé les 3 captures + le fichier `studio-3d.html`. Committé + poussé le correctif.

---

### UTILISATEUR
> On va basculer sur l'ordi, donne moi un truc qu'une autre session claude pourrait continuer le travail

**CLAUDE (actions).** Écrit et poussé un **`CLAUDE.md`** (document de passation opérationnel, lu automatiquement par Claude Code) : vision, état des 3 moteurs, comment lancer/tester (+ techniques de test hors-ligne), carte du code de `studio-3d.html` avec « où éditer pour… », feuille de route priorisée, conventions & git, checklist de reprise. Mis à jour le `README.md`. Committé + poussé.

---

### UTILISATEUR
> Copie exactement toute la conversation plus ce que je t'ai dit' plus le der'ier studio theoriquement pour que claude code genere moi ça

**CLAUDE (actions).** Créé **ce document** (`docs/passation-complete.md`) : genèse (Partie 1), conversation mot pour mot (Partie 2), état livré (Partie 3), prompt prêt-à-coller pour Claude Code (Partie 4), et **la source intégrale du dernier `studio-3d.html` en Annexe A**. Committé + poussé.

---

## Partie 3 — État final livré

- **Un seul fichier applicatif** : `studio-3d.html` (HTML + CSS + JS autonome, ~1220 lignes).
- **14 `.glb`** à la racine (12 exposés dans l'UI, doublons écartés).
- **Docs** : `CLAUDE.md`, `README.md`, `docs/passation-complete.md` (ce fichier).

État des 3 moteurs :

| Moteur | État | Détail |
|---|---|---|
| Studio 3D | ✅ | Vrais `.glb` Draco, rotation 360°, matières PBR, colorways, fiche, export PNG/PDF |
| Croquis 2D | ✅ | Dessin + 8 points de couture + silhouettes, undo/redo, export PNG — 100% hors-ligne |
| Générer IA | ⏳ | Interface complète mais inerte — **backend de génération à brancher** |

Limites connues : dépendance CDN pour le 3D (three.js, décodeur Draco, Google Fonts) ; recolorage 3D global (multiplie la texture, peut être « muddy ») ; silhouettes 2D simples (pas 9-têtes multi-poses) ; pas de sauvegarde/chargement de projet éditable (seulement PNG/PDF) ; mode IA sans backend.

Historique git (branche `claude/atelier-studio-3d-to7p54`) :
- `Studio 3D: load real Draco-compressed GLB garments`
- `Croquis 2D: functional drawing table with stitch library`
- `Hide 3D loader overlay when switching to 2D / IA modes`
- `Add handoff doc (CLAUDE.md) + README for session continuity`
- (+ ce document)

---

## Partie 4 — Prompt prêt-à-coller pour Claude Code

Ouvre le repo sur ton ordi, lance `claude`, et colle ceci :

```
Tu reprends le projet « Atelier » (studio de design/stylisme de costumes, marque
tailleur classique, interface en français). Lis d'abord CLAUDE.md et
docs/passation-complete.md à la racine — ils contiennent toute la genèse, la
conversation de développement et l'état actuel.

Contexte : toute l'app tient dans le fichier unique studio-3d.html (à garder tel
quel, pas de build/framework). Elle a 3 moteurs : Studio 3D (✅ charge les vrais
.glb Draco), Croquis 2D (✅ dessin + points de couture), Générer IA (⏳ interface
prête, backend à brancher).

Pour lancer : `python3 -m http.server` puis http://localhost:8000/studio-3d.html
(servir en HTTP, pas file://). Le 3D a besoin d'internet (CDN three.js) ; le 2D
marche hors-ligne.

Prochaine tâche : [DÉCRIS ICI CE QUE TU VEUX — ex. « brancher le mode Générer IA
sur une vraie API de génération d'images » ou « appliquer un logo/print sur le
vêtement en 3D »]. Travaille sur la branche claude/atelier-studio-3d-to7p54,
commit en anglais concis, ne pousse pas sur main, n'ouvre pas de PR sans que je
le demande.
```

> Note : une nouvelle session repart **à froid** (elle n'a pas le fil de notre chat en mémoire). Ces documents lui redonnent le contexte ; c'est leur rôle.

---

## Annexe A — Source intégrale du dernier `studio-3d.html`

*Copie exacte du fichier livré. La version de référence reste `studio-3d.html` à la racine du repo (ne pas laisser cette annexe diverger ; en cas de doute, le fichier racine fait foi).*

```html
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>Atelier — Studio 3D</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  :root{
    --ivory:#f4f1ea;
    --paper:#eae5da;
    --charcoal:#26252a;
    --charcoal-2:#1c1b1f;
    --ink:#141317;
    --navy:#2b3a55;
    --brass:#b08d57;
    --brass-2:#c8a36a;
    --line:rgba(244,241,234,.10);
    --line-strong:rgba(244,241,234,.18);
    --muted:#9c968b;
    --text:#f1ede4;
    --panel:#211f24;
    --panel-2:#2a282e;
    --radius:11px;
    --sans:'Inter',system-ui,sans-serif;
    --serif:'Fraunces',Georgia,serif;
    --mono:'IBM Plex Mono',ui-monospace,monospace;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%}
  body{
    font-family:var(--sans);
    color:var(--text);
    background:var(--charcoal-2);
    overflow:hidden;
    -webkit-font-smoothing:antialiased;
  }
  button{font-family:inherit;color:inherit;cursor:pointer;border:none;background:none}
  ::selection{background:var(--brass);color:#1a1a1a}

  /* ---------- Layout ---------- */
  .app{display:grid;grid-template-rows:auto 1fr;height:100vh;height:100dvh}

  /* ---------- Header ---------- */
  header{
    display:flex;align-items:center;gap:24px;
    padding:0 22px;height:60px;
    background:linear-gradient(180deg,#232127,#1a191d);
    border-bottom:1px solid var(--line-strong);
    z-index:20;
  }
  .brand{display:flex;align-items:baseline;gap:10px;min-width:190px}
  .brand .mark{
    font-family:var(--serif);font-weight:600;font-size:22px;letter-spacing:.02em;
    color:var(--ivory);
  }
  .brand .mark em{color:var(--brass-2);font-style:normal}
  .brand .sub{font-family:var(--mono);font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)}

  .modes{display:flex;gap:4px;background:#171619;padding:4px;border-radius:10px;border:1px solid var(--line)}
  .modes button{
    padding:8px 15px;border-radius:7px;font-size:13px;font-weight:500;color:var(--muted);
    display:flex;align-items:center;gap:7px;transition:.18s;white-space:nowrap;
  }
  .modes button .dot{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.45}
  .modes button:hover{color:var(--text)}
  .modes button.active{background:linear-gradient(180deg,#34323a,#2a282f);color:var(--ivory);box-shadow:0 1px 0 rgba(255,255,255,.05) inset,0 2px 6px rgba(0,0,0,.3)}
  .modes button.active .dot{opacity:1;background:var(--brass-2)}

  .header-right{margin-left:auto;display:flex;align-items:center;gap:10px}
  .pill{
    font-family:var(--mono);font-size:11px;letter-spacing:.05em;color:var(--muted);
    padding:6px 11px;border:1px solid var(--line);border-radius:20px;
  }
  .pill b{color:var(--brass-2);font-weight:500}
  .btn-ghost{
    padding:8px 14px;border:1px solid var(--line-strong);border-radius:8px;font-size:12.5px;color:var(--text);
    transition:.18s;display:flex;align-items:center;gap:7px;
  }
  .btn-ghost:hover{background:#2c2a30;border-color:var(--brass)}

  /* ---------- Main grid ---------- */
  main{display:grid;grid-template-columns:250px 1fr 296px;min-height:0}

  .col{background:var(--panel);min-height:0;display:flex;flex-direction:column;overflow:hidden}
  .col.left{border-right:1px solid var(--line)}
  .col.right{border-left:1px solid var(--line)}
  .col-scroll{overflow-y:auto;padding:16px 15px 26px;flex:1}
  .col-scroll::-webkit-scrollbar{width:9px}
  .col-scroll::-webkit-scrollbar-thumb{background:#3a383f;border-radius:6px;border:2px solid var(--panel)}
  .col-scroll::-webkit-scrollbar-thumb:hover{background:#4a474f}

  .sec{margin-bottom:22px}
  .sec-h{
    font-family:var(--mono);font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);
    display:flex;align-items:center;gap:9px;margin:0 2px 12px;
  }
  .sec-h::after{content:"";flex:1;height:1px;background:var(--line)}

  /* Garment list */
  .cat-label{font-size:10.5px;font-family:var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#6f6a61;margin:14px 2px 7px}
  .cat-label:first-child{margin-top:0}
  .garment{
    display:flex;align-items:center;gap:11px;width:100%;text-align:left;
    padding:9px 10px;border-radius:9px;font-size:13.5px;color:#cdc7bc;transition:.15s;
    border:1px solid transparent;
  }
  .garment .ico{
    width:30px;height:30px;flex:none;border-radius:7px;display:grid;place-items:center;
    background:#2f2d34;border:1px solid var(--line);color:var(--brass-2);
  }
  .garment .ico svg{width:17px;height:17px}
  .garment:hover{background:#2b2930;color:var(--text)}
  .garment.active{background:linear-gradient(90deg,rgba(176,141,87,.16),rgba(176,141,87,.05));border-color:rgba(176,141,87,.4);color:var(--ivory)}
  .garment.active .ico{background:var(--brass);color:#201a10;border-color:var(--brass-2)}

  /* Material swatches */
  .swatches{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  .swatch{
    position:relative;border-radius:9px;overflow:hidden;border:1px solid var(--line);
    transition:.15s;text-align:left;
  }
  .swatch .chip{height:44px;position:relative}
  .swatch .chip::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(0,0,0,.14))}
  .swatch .lbl{padding:7px 9px 8px;background:#232127}
  .swatch .lbl b{display:block;font-size:12px;font-weight:500;color:#e7e1d6}
  .swatch .lbl span{font-size:10px;font-family:var(--mono);color:var(--muted);letter-spacing:.03em}
  .swatch:hover{border-color:var(--brass);transform:translateY(-1px)}
  .swatch.active{border-color:var(--brass-2);box-shadow:0 0 0 1px var(--brass-2),0 4px 14px rgba(0,0,0,.35)}
  .swatch.active::before{content:"✓";position:absolute;top:6px;right:8px;z-index:2;color:#fff;font-size:12px;text-shadow:0 1px 3px rgba(0,0,0,.6)}

  /* ---------- Stage ---------- */
  .stage{position:relative;min-height:0;overflow:hidden;
    background:radial-gradient(120% 90% at 50% 12%,#34323a 0%,#262429 45%,#191819 100%);}
  #view{position:absolute;inset:0;display:block;touch-action:none;cursor:grab}
  #view:active{cursor:grabbing}
  .stage-grain{position:absolute;inset:0;pointer-events:none;opacity:.5;mix-blend-mode:overlay;
    background-image:radial-gradient(circle at 50% 40%,transparent 55%,rgba(0,0,0,.45) 100%)}

  .stage-top{position:absolute;top:16px;left:18px;right:18px;display:flex;align-items:center;gap:12px;pointer-events:none;z-index:5}
  .stage-title{pointer-events:auto}
  .stage-title h2{font-family:var(--serif);font-weight:500;font-size:20px;color:var(--ivory);letter-spacing:.01em;line-height:1.1}
  .stage-title p{font-family:var(--mono);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-top:3px}

  .stage-tools{margin-left:auto;display:flex;gap:7px;pointer-events:auto}
  .tool{
    width:38px;height:38px;border-radius:9px;display:grid;place-items:center;
    background:rgba(28,27,31,.72);backdrop-filter:blur(8px);border:1px solid var(--line-strong);
    color:#d7d1c6;transition:.16s;
  }
  .tool svg{width:18px;height:18px}
  .tool:hover{background:rgba(44,42,48,.9);border-color:var(--brass);color:#fff}
  .tool.on{background:var(--brass);border-color:var(--brass-2);color:#201a10}

  .loader{position:absolute;inset:0;display:grid;place-items:center;z-index:8;background:rgba(20,19,23,.55);backdrop-filter:blur(3px);transition:opacity .4s}
  .loader.hidden{opacity:0;pointer-events:none}
  .loader .ring{width:46px;height:46px;border-radius:50%;border:2.5px solid rgba(255,255,255,.14);border-top-color:var(--brass-2);animation:spin .8s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  .loader .txt{position:absolute;margin-top:82px;font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}

  .hint{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);z-index:5;
    font-family:var(--mono);font-size:11px;letter-spacing:.08em;color:var(--muted);
    background:rgba(20,19,23,.55);padding:7px 14px;border-radius:20px;border:1px solid var(--line);
    display:flex;align-items:center;gap:9px;pointer-events:none;transition:opacity .5s}
  .hint svg{width:14px;height:14px;opacity:.8}

  /* ---------- Colorways band ---------- */
  .colorways{position:absolute;bottom:0;left:0;right:0;z-index:6;
    background:linear-gradient(180deg,transparent,rgba(20,19,23,.82) 40%);
    padding:26px 20px 15px;display:flex;align-items:center;gap:14px}
  .colorways .cw-label{font-family:var(--mono);font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
  .cw-row{display:flex;gap:9px;overflow-x:auto;padding:2px}
  .cw-row::-webkit-scrollbar{height:0}
  .cw{width:32px;height:32px;border-radius:50%;flex:none;border:2px solid rgba(255,255,255,.14);transition:.15s;position:relative}
  .cw:hover{transform:scale(1.12);border-color:rgba(255,255,255,.5)}
  .cw.active{border-color:#fff;box-shadow:0 0 0 2px var(--brass-2)}

  /* ---------- Right: fiche technique ---------- */
  .fiche-hero{padding:16px 15px 14px;border-bottom:1px solid var(--line);background:linear-gradient(180deg,#262429,#211f24)}
  .fiche-hero .mat-name{font-family:var(--serif);font-size:21px;font-weight:500;color:var(--ivory);display:flex;align-items:center;gap:11px}
  .fiche-hero .mat-name .swphere{width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,.25);flex:none;box-shadow:0 2px 6px rgba(0,0,0,.4)}
  .fiche-hero .mat-tag{font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--brass-2);margin-top:6px}

  .spec{display:flex;justify-content:space-between;gap:12px;padding:11px 2px;border-bottom:1px solid var(--line);font-size:13px}
  .spec:last-child{border-bottom:none}
  .spec .k{color:var(--muted)}
  .spec .v{color:var(--text);text-align:right;font-weight:500}
  .spec .v.mono{font-family:var(--mono);font-size:12px}

  .note{
    background:#1b1a1e;border:1px solid var(--line);border-radius:10px;padding:12px;margin-top:4px;
    font-size:12.5px;line-height:1.55;color:#c6c0b5;
  }
  .note .nh{font-family:var(--mono);font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--brass-2);margin-bottom:6px}
  .note textarea{width:100%;background:transparent;border:none;color:#d8d2c7;font-family:inherit;font-size:12.5px;line-height:1.55;resize:vertical;min-height:52px;outline:none}
  .note textarea::placeholder{color:#6d675e}

  .export-row{display:flex;gap:8px;margin-top:14px}
  .export-row button{flex:1;padding:10px;border-radius:9px;font-size:12.5px;font-weight:500;border:1px solid var(--line-strong);transition:.16s;display:flex;align-items:center;justify-content:center;gap:7px;color:#d7d1c6}
  .export-row button svg{width:15px;height:15px}
  .export-row button:hover{border-color:var(--brass);background:#2a282e;color:#fff}
  .export-row button.primary{background:var(--brass);color:#201a10;border-color:var(--brass-2)}
  .export-row button.primary:hover{background:var(--brass-2)}

  /* ---------- Placeholder panels (2D / IA) ---------- */
  .placeholder{position:absolute;inset:0;z-index:7;display:none;flex-direction:column;background:var(--panel)}
  .placeholder.show{display:flex}
  .ph-inner{margin:auto;text-align:center;max-width:440px;padding:30px}
  .ph-badge{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--brass-2);border:1px solid rgba(176,141,87,.4);padding:6px 13px;border-radius:20px;margin-bottom:22px}
  .ph-inner h3{font-family:var(--serif);font-size:30px;font-weight:500;color:var(--ivory);margin-bottom:12px}
  .ph-inner p{font-size:14px;line-height:1.65;color:var(--muted);margin-bottom:8px}
  .ph-inner .big-ico{width:66px;height:66px;margin:0 auto 20px;border-radius:16px;display:grid;place-items:center;background:#2a282f;border:1px solid var(--line-strong);color:var(--brass-2)}
  .ph-inner .big-ico svg{width:34px;height:34px}

  /* IA mock layout */
  .ia-grid{display:grid;grid-template-columns:1fr 200px;gap:1px;background:var(--line);height:100%}
  .ia-main{background:var(--panel);padding:28px;overflow-y:auto}
  .ia-side{background:#1e1c21;padding:18px 15px;overflow-y:auto}
  .ia-side .sec-h{margin-top:0}
  .upl{border:1.5px dashed var(--line-strong);border-radius:14px;padding:34px 20px;text-align:center;color:var(--muted);background:#1d1c20;margin-bottom:20px}
  .upl svg{width:30px;height:30px;color:var(--brass-2);margin-bottom:10px}
  .upl b{color:#d7d1c6;font-weight:500;display:block;font-size:14px;margin-bottom:3px}
  .upl span{font-size:12px}
  .field{margin-bottom:14px}
  .field label{display:block;font-family:var(--mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
  .field input{width:100%;background:#1a191d;border:1px solid var(--line-strong);border-radius:9px;padding:11px 13px;color:var(--text);font-family:inherit;font-size:13.5px;outline:none;transition:.15s}
  .field input:focus{border-color:var(--brass)}
  .field input::placeholder{color:#615c54}
  .gen-btn{width:100%;padding:13px;border-radius:10px;background:var(--brass);color:#201a10;font-weight:600;font-size:14px;display:flex;align-items:center;justify-content:center;gap:9px;opacity:.55;cursor:not-allowed}
  .ia-hist{display:flex;flex-direction:column;gap:10px}
  .ia-thumb{aspect-ratio:3/4;border-radius:9px;background:linear-gradient(135deg,#2c2a30,#232127);border:1px solid var(--line);display:grid;place-items:center;color:#4c4841;font-family:var(--mono);font-size:10px;letter-spacing:.1em}

  .soon-tag{font-family:var(--mono);font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:#201a10;background:var(--brass-2);padding:2px 7px;border-radius:4px;margin-left:8px;vertical-align:middle}

  /* ---------- 2D Sketch studio ---------- */
  .sketch-wrap{flex-direction:row!important}
  .sk-rail{width:186px;flex:none;background:#1e1c21;border-right:1px solid var(--line);padding:15px 13px;overflow-y:auto;display:flex;flex-direction:column;gap:16px}
  .sk-rail::-webkit-scrollbar{width:8px}.sk-rail::-webkit-scrollbar-thumb{background:#3a383f;border-radius:6px}
  .sk-modeseg{display:flex;background:#171619;padding:4px;border-radius:9px;border:1px solid var(--line);gap:3px}
  .sk-modeseg button{flex:1;padding:8px 0;border-radius:6px;font-size:12.5px;font-weight:500;color:var(--muted);transition:.15s}
  .sk-modeseg button.active{background:linear-gradient(180deg,#34323a,#2a282f);color:var(--ivory)}
  .sk-group{display:flex;flex-direction:column;gap:9px}
  .sk-h{font-family:var(--mono);font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
  .sk-tools{display:flex;gap:7px}
  .sk-t{width:40px;height:38px;border-radius:8px;background:#2a282f;border:1px solid var(--line);color:#cdc7bc;display:grid;place-items:center;transition:.15s}
  .sk-t svg{width:18px;height:18px}
  .sk-t:hover{border-color:var(--brass);color:#fff}
  .sk-t.active{background:var(--brass);border-color:var(--brass-2);color:#201a10}
  .sk-stitches{display:flex;flex-direction:column;gap:6px}
  .sk-st{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:8px;background:#232127;border:1px solid var(--line);color:#cdc7bc;font-size:12px;transition:.15s;text-align:left}
  .sk-st canvas{width:40px;height:16px;flex:none;border-radius:3px;background:#12110f}
  .sk-st:hover{border-color:var(--brass);color:#fff}
  .sk-st.active{border-color:var(--brass-2);background:linear-gradient(90deg,rgba(176,141,87,.18),transparent);color:var(--ivory)}
  .sk-range{-webkit-appearance:none;appearance:none;height:5px;border-radius:4px;background:#3a383f;outline:none}
  .sk-range::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--brass-2);cursor:pointer;border:2px solid #1e1c21}
  .sk-range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--brass-2);cursor:pointer;border:2px solid #1e1c21}
  .sk-colors{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
  .sk-col{width:100%;aspect-ratio:1;border-radius:50%;border:2px solid rgba(255,255,255,.12);transition:.12s}
  .sk-col:hover{transform:scale(1.12)}
  .sk-col.active{border-color:#fff;box-shadow:0 0 0 2px var(--brass-2)}
  .sk-select{width:100%;background:#171619;border:1px solid var(--line-strong);border-radius:8px;padding:9px 10px;color:var(--text);font-family:inherit;font-size:12.5px;outline:none}
  .sk-actions{margin-top:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding-top:8px}
  .sk-actions button{height:38px;border-radius:8px;background:#2a282f;border:1px solid var(--line);color:#cdc7bc;display:grid;place-items:center;transition:.15s}
  .sk-actions button svg{width:17px;height:17px}
  .sk-actions button:hover{border-color:var(--brass);color:#fff}
  .sk-actions button.primary{background:var(--brass);border-color:var(--brass-2);color:#201a10}
  .sk-actions button.primary:hover{background:var(--brass-2)}
  .sk-actions button:disabled{opacity:.35;cursor:default}
  .sk-stage{flex:1;position:relative;min-width:0;background:#d9d3c4}
  #sketch2d{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:none}

  @media (max-width:1080px){
    main{grid-template-columns:210px 1fr 250px}
  }
</style>
</head>
<body>
<div class="app">
  <!-- ============ HEADER ============ -->
  <header>
    <div class="brand">
      <span class="mark">Atelier<em>.</em></span>
      <span class="sub">Studio</span>
    </div>
    <nav class="modes" id="modes">
      <button data-mode="sketch"><span class="dot"></span>Croquis 2D</button>
      <button data-mode="studio" class="active"><span class="dot"></span>Studio 3D</button>
      <button data-mode="ai"><span class="dot"></span>Générer IA</button>
    </nav>
    <div class="header-right">
      <span class="pill" id="polyPill">Maillage <b>—</b></span>
      <button class="btn-ghost" id="btnReset" title="Recentrer la vue">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" width="16" height="16"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 4v4h4"/></svg>
        Recadrer
      </button>
    </div>
  </header>

  <!-- ============ MAIN ============ -->
  <main>
    <!-- LEFT : garments + materials -->
    <aside class="col left">
      <div class="col-scroll">
        <div class="sec">
          <div class="sec-h">Bibliothèque de pièces</div>
          <div id="garmentList"></div>
        </div>
        <div class="sec">
          <div class="sec-h">Matières</div>
          <div class="swatches" id="matGrid"></div>
        </div>
      </div>
    </aside>

    <!-- CENTER : 3D stage + placeholders -->
    <section class="stage">
      <canvas id="view"></canvas>
      <div class="stage-grain"></div>

      <div class="stage-top">
        <div class="stage-title">
          <h2 id="stTitle">Veste ouverte</h2>
          <p id="stSub">Studio 3D · rotation 360°</p>
        </div>
        <div class="stage-tools">
          <button class="tool on" id="tglAuto" title="Rotation automatique">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v5h-5"/></svg>
          </button>
          <button class="tool" id="tglWire" title="Fil de fer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2 2 7v10l10 5 10-5V7L12 2Z"/><path d="M2 7l10 5 10-5M12 12v10"/></svg>
          </button>
          <button class="tool" id="tglHD" title="Rendu HD">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 9v6M6 12h3M9 9v6M14 9v6h1.5a2.5 2.5 0 0 0 0-5H14"/></svg>
          </button>
        </div>
      </div>

      <div class="hint" id="hint">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="3.5"/></svg>
        Glissez pour pivoter · molette pour zoomer
      </div>

      <div class="loader" id="loader">
        <div class="ring"></div>
        <div class="txt" id="loaderTxt">Chargement du modèle…</div>
      </div>

      <!-- Colorways -->
      <div class="colorways">
        <span class="cw-label">Colorways</span>
        <div class="cw-row" id="cwRow"></div>
      </div>

      <!-- 2D sketch studio -->
      <div class="placeholder sketch-wrap" id="ph-sketch">
        <div class="sk-rail">
          <div class="sk-modeseg" id="skMode">
            <button data-m="draw" class="active">Dessin</button>
            <button data-m="tech">Technique</button>
          </div>

          <div class="sk-group" id="skDrawTools">
            <div class="sk-h">Outil</div>
            <div class="sk-tools">
              <button class="sk-t active" data-tool="pencil" title="Crayon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/></svg></button>
              <button class="sk-t" data-tool="marker" title="Feutre"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 11l-6 6v3h3l6-6"/><path d="M14 6l4 4M18.5 2.5a2.1 2.1 0 0 1 3 3L10 17l-4 1 1-4L18.5 2.5Z"/></svg></button>
              <button class="sk-t" data-tool="erase" title="Gomme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 15l7-7 6 6-4 4H8l-4-3Z"/><path d="M14 20h6"/></svg></button>
            </div>
          </div>

          <div class="sk-group" id="skStitchGroup" style="display:none">
            <div class="sk-h">Points de couture</div>
            <div class="sk-stitches" id="skStitches"></div>
          </div>

          <div class="sk-group">
            <div class="sk-h">Épaisseur</div>
            <input type="range" id="skSize" min="1" max="26" value="3" class="sk-range">
          </div>

          <div class="sk-group">
            <div class="sk-h">Couleur</div>
            <div class="sk-colors" id="skColors"></div>
          </div>

          <div class="sk-group">
            <div class="sk-h">Silhouette</div>
            <select id="skSilhouette" class="sk-select">
              <option value="buste">Buste tailleur</option>
              <option value="robe">Ligne robe</option>
              <option value="none">Aucune</option>
            </select>
          </div>

          <div class="sk-actions">
            <button id="skUndo" title="Annuler"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg></button>
            <button id="skRedo" title="Rétablir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg></button>
            <button id="skClear" title="Tout effacer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg></button>
            <button id="skSave" class="primary" title="Exporter PNG"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v3h16v-3"/></svg></button>
          </div>
        </div>
        <div class="sk-stage">
          <canvas id="sketch2d"></canvas>
        </div>
      </div>

      <!-- IA placeholder -->
      <div class="placeholder" id="ph-ai">
        <div class="ia-grid">
          <div class="ia-main">
            <div class="ph-badge">● Moteur génératif — bientôt</div>
            <h3 style="font-family:var(--serif);font-size:26px;font-weight:500;color:var(--ivory);margin:6px 0 20px">Référence → Rendu</h3>
            <div class="upl">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
              <b>Déposez une image de référence</b>
              <span>PNG, JPG · glisser-déposer ou parcourir</span>
            </div>
            <div class="field"><label>Placement</label><input placeholder="ex. bas de la veste, revers…" disabled></div>
            <div class="field"><label>Matériau</label><input placeholder="ex. denim, laine peignée…" disabled></div>
            <div class="field"><label>Détails</label><input placeholder="ex. écru, surpiqûre ton sur ton…" disabled></div>
            <button class="gen-btn"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3v4M3 5h4M6 17v4M4 19h4M13 3l2.5 6.5L22 12l-6.5 2.5L13 21l-2.5-6.5L4 12l6.5-2.5L13 3Z"/></svg> Générer la variante</button>
          </div>
          <div class="ia-side">
            <div class="sec-h">Historique</div>
            <div class="ia-hist">
              <div class="ia-thumb">V—1</div>
              <div class="ia-thumb">V—2</div>
              <div class="ia-thumb">V—3</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- RIGHT : fiche technique -->
    <aside class="col right">
      <div class="fiche-hero">
        <div class="mat-name"><span class="swphere" id="ficheSw"></span><span id="ficheName">Laine froide</span></div>
        <div class="mat-tag" id="ficheTag">Super 120's · sergé</div>
      </div>
      <div class="col-scroll">
        <div class="sec">
          <div class="sec-h">Fiche technique</div>
          <div class="spec"><span class="k">Composition</span><span class="v" id="sComp">100% laine vierge</span></div>
          <div class="spec"><span class="k">Grammage</span><span class="v mono" id="sWeight">260 g/m²</span></div>
          <div class="spec"><span class="k">Armure</span><span class="v" id="sWeave">Sergé 2/1</span></div>
          <div class="spec"><span class="k">Tombé</span><span class="v" id="sDrape">Structuré</span></div>
          <div class="spec"><span class="k">Entretien</span><span class="v" id="sCare">Nettoyage à sec</span></div>
        </div>
        <div class="sec">
          <div class="sec-h">Recommandation couture</div>
          <div class="note">
            <div class="nh">Atelier</div>
            <div id="sSew">Entoilage traditionnel à cheval. Points main sur les revers, boutonnières passepoilées. Repassage à la pattemouille.</div>
          </div>
        </div>
        <div class="sec">
          <div class="sec-h">Annotations</div>
          <div class="note">
            <div class="nh">Notes libres</div>
            <textarea id="userNotes" placeholder="Mesures, ajustements, références fournisseur…"></textarea>
          </div>
          <div class="export-row">
            <button id="btnPng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>PNG</button>
            <button class="primary" id="btnPdf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>Fiche PDF</button>
          </div>
        </div>
      </div>
    </aside>
  </main>
</div>

<script>
  // Connectivity watchdog: three.js + fonts load from CDN. If the ES module
  // never boots (offline / CDN blocked), replace the endless spinner with a
  // clear message instead of leaving the studio hanging.
  window.addEventListener('load', function(){
    setTimeout(function(){
      if(window.__ATELIER_OK) return;
      var t = document.getElementById('loaderTxt');
      if(t){ t.innerHTML = 'Connexion requise pour charger le moteur 3D<br><span style="opacity:.7">(three.js via CDN)</span>'; t.style.color='#e0b585'; }
      var gl = document.getElementById('garmentList');
      if(gl && !gl.children.length){
        gl.innerHTML = '<div style="font-size:12.5px;line-height:1.6;color:#9c968b;padding:6px 2px">'+
          'Le Studio 3D charge le moteur (three.js) et les polices depuis un CDN. '+
          'Ouvrez cette page avec une connexion internet — de préférence via un petit serveur local '+
          '(<code style="font-family:monospace;color:#c8a36a">python3 -m http.server</code>) '+
          'plutôt qu’en <code style="font-family:monospace;color:#c8a36a">file://</code>, pour que les modèles .glb se chargent.</div>';
      }
    }, 9000);
  });
</script>
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
  }
}
</script>

<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ============================================================
   DATA
============================================================ */
const GARMENTS = [
  { cat:'Vestes',   file:'free_jacket-v1.glb',                    name:'Veste ouverte' },
  { cat:'Chemises', file:'shirt_with_long_sleeves-v1.glb',        name:'Chemise classique' },
  { cat:'Chemises', file:'dickies_long_sleeve_shirt 2.glb',       name:'Chemise workwear' },
  { cat:'Chemises', file:'free_shirt_rolled_up_sleeves2-v1.glb',  name:'Chemise manches retroussées' },
  { cat:'Polos & T-shirts', file:'short_sleeve_polo-v1.glb',      name:'Polo manches courtes' },
  { cat:'Polos & T-shirts', file:'short_sleeve_t-_shirt-v1.glb',  name:'T-shirt manches courtes' },
  { cat:'Polos & T-shirts', file:'long_sleeve_t-_shirt-v1.glb',   name:'T-shirt manches longues' },
  { cat:'Sweats',   file:'balenciaga_hoodie-v1.glb',              name:'Hoodie couture' },
  { cat:'Sweats',   file:'hoodie2-v1.glb',                        name:'Hoodie classique' },
  { cat:'Sweats',   file:'oversized_hoodie-v2.glb',              name:'Hoodie oversize' },
  { cat:'Sweats',   file:'classic_black_flame_hoodie-v3.glb',    name:'Hoodie graphique' },
  { cat:'Robes',    file:'long_dress_with_one_long_sleeve-v1.glb',name:'Robe longue asymétrique' },
];

const ICONS = {
  'Vestes':'<path d="M6 3l6 4 6-4v18l-4-2V9l-2 1.5L10 9v10l-4 2V3Z"/>',
  'Chemises':'<path d="M6 3l6 3 6-3 3 4-3 3v10H6V10L3 7l3-4Z"/><path d="M12 6v14"/>',
  'Polos & T-shirts':'<path d="M8 3 3 7l3 3v11h12V10l3-3-5-4-4 3-4-3Z"/>',
  'Sweats':'<path d="M8 3 3 8l3 3v10h12V11l3-3-5-5-4 3-4-3Z"/><path d="M10 3a2 2 0 0 0 4 0"/>',
  'Robes':'<path d="M9 3h6l-1 5 5 13H5l5-13-1-5Z"/><path d="M9 3l3 5 3-5"/>',
};

// material families — color + PBR feel + technical sheet
const MATERIALS = [
  { id:'laine',    name:'Laine froide',  tag:"Super 120's · sergé",  hex:'#3c4657', rough:.82, sheen:.10, sheenColor:'#5a6478',
    comp:'100% laine vierge', weight:'260 g/m²', weave:'Sergé 2/1', drape:'Structuré', care:'Nettoyage à sec',
    sew:'Entoilage traditionnel à cheval. Points main sur les revers, boutonnières passepoilées. Repassage à la pattemouille.' },
  { id:'flanelle', name:'Flanelle',      tag:'Grattée · douce',      hex:'#6f7078', rough:.95, sheen:.05, sheenColor:'#8a8a92',
    comp:'100% laine grattée', weight:'340 g/m²', weave:'Sergé feutré', drape:'Souple lourd', care:'Nettoyage à sec',
    sew:'Marges de couture surjetées, la flanelle s’effiloche. Éviter le sur-repassage qui lustre la surface.' },
  { id:'lin',      name:'Lin',           tag:'Toile · froissé chic', hex:'#c8bda0', rough:.9, sheen:.06, sheenColor:'#e6dcc4',
    comp:'100% lin lavé', weight:'190 g/m²', weave:'Toile', drape:'Fluide, vivant', care:'Lavage 30° · repassage humide',
    sew:'Coutures anglaises conseillées. Prévoir le froissé naturel comme parti pris esthétique.' },
  { id:'coton',    name:'Coton',         tag:'Popeline · net',       hex:'#e8e4dc', rough:.7, sheen:.12, sheenColor:'#ffffff',
    comp:'100% coton peigné', weight:'130 g/m²', weave:'Popeline', drape:'Net, tenu', care:'Lavage 40°',
    sew:'Coutures rabattues pour les chemises. Col et poignets thermocollés fins.' },
  { id:'soie',     name:'Soie',          tag:'Satin · lumière',      hex:'#8a2f3b', rough:.28, sheen:.6, sheenColor:'#ff7a86',
    comp:'100% soie', weight:'90 g/m²', weave:'Satin', drape:'Coulant, brillant', care:'Nettoyage à sec délicat',
    sew:'Aiguille microtex fine. Coutures françaises, bâtir avant piqûre pour éviter les faux plis.' },
  { id:'velours',  name:'Velours',       tag:'Ras · profond',        hex:'#39302e', rough:.72, sheen:.4, sheenColor:'#7a5a52',
    comp:'82% coton 18% soie', weight:'300 g/m²', weave:'Velours ras', drape:'Riche, mat profond', care:'Nettoyage à sec',
    sew:'Coudre dans le sens du poil. Ne pas repasser à plat — utiliser une planche à velours.' },
  { id:'cachemire',name:'Cachemire',     tag:'Peigné · noble',       hex:'#a9825b', rough:.86, sheen:.14, sheenColor:'#c8a882',
    comp:'100% cachemire', weight:'240 g/m²', weave:'Sergé fin', drape:'Moelleux, drapé', care:'Nettoyage à sec spécialisé',
    sew:'Entoilage léger pour préserver le tombé. Manipulation minimale, pièce noble.' },
  { id:'tweed',    name:'Tweed',         tag:'Chiné · rustique',     hex:'#575040', rough:.97, sheen:.04, sheenColor:'#6e6752',
    comp:'100% laine cardée', weight:'420 g/m²', weave:'Chevron', drape:'Rigide, chaleureux', care:'Nettoyage à sec',
    sew:'Coutures ouvertes surjetées. Idéal pour vestes structurées et pièces d’hiver.' },
  { id:'denim',    name:'Denim',         tag:'Sergé · indigo',       hex:'#3b5169', rough:.88, sheen:.08, sheenColor:'#5f7896',
    comp:'100% coton', weight:'380 g/m²', weave:'Sergé 3/1', drape:'Rigide, casse marquée', care:'Lavage 30° à l’envers',
    sew:'Fil poissé ton doré, surpiqûres apparentes. Rivets aux points de tension.' },
];

const COLORWAYS = ['#26262b','#2b3a55','#3c4657','#6f7078','#8a2f3b','#4a5340','#c8bda0','#a9825b','#e8e4dc','#7a4b2a','#39302e','#b08d57'];

/* ============================================================
   THREE.JS SETUP
============================================================ */
const canvas = document.getElementById('view');
const stage  = canvas.parentElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true, preserveDrawingBuffer:true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 0.4, 5);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.enablePan = false;
controls.minDistance = 1.5;
controls.maxDistance = 9;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.4;

// Environment (reflections) via RoomEnvironment — no external asset
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

// Lights
const hemi = new THREE.HemisphereLight(0xffffff, 0x2a2a30, 0.55);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff4e2, 2.1);
key.position.set(3, 6, 4);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.bias = -0.0004;
key.shadow.camera.near = 0.5;
key.shadow.camera.far = 20;
key.shadow.camera.left = -3; key.shadow.camera.right = 3;
key.shadow.camera.top = 3; key.shadow.camera.bottom = -3;
scene.add(key);
const fill = new THREE.DirectionalLight(0xbcd0ff, 0.5);
fill.position.set(-4, 2, -3);
scene.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 0.7);
rim.position.set(-2, 4, -5);
scene.add(rim);

// Shadow catcher
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.ShadowMaterial({ opacity: 0.32 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

/* ============================================================
   LOADER
============================================================ */
const draco = new DRACOLoader();
draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(draco);

let currentModel = null;
let editableMats = [];   // physical materials we control
let wireframe = false;

function disposeModel(obj){
  obj.traverse(o=>{
    if(o.isMesh){
      o.geometry?.dispose();
      const m = o.material;
      (Array.isArray(m)?m:[m]).forEach(mm=>{ mm?.map?.dispose(); mm?.dispose(); });
    }
  });
}

function loadGarment(g){
  const loader = document.getElementById('loader');
  const ltxt = document.getElementById('loaderTxt');
  loader.classList.remove('hidden');
  ltxt.textContent = 'Chargement · ' + g.name;

  gltfLoader.load(encodeURIComponent(g.file),
    (gltf)=>{
      if(currentModel){ scene.remove(currentModel); disposeModel(currentModel); }
      editableMats = [];
      const model = gltf.scene;

      // Convert materials to physical for fabric control + collect
      let triCount = 0;
      model.traverse(o=>{
        if(o.isMesh){
          o.castShadow = true; o.receiveShadow = true;
          if(o.geometry?.index) triCount += o.geometry.index.count/3;
          else if(o.geometry?.attributes?.position) triCount += o.geometry.attributes.position.count/3;
          const src = Array.isArray(o.material)?o.material:[o.material];
          const out = src.map(sm=>{
            const p = new THREE.MeshPhysicalMaterial();
            if(sm){ try{ p.copy(sm); }catch(e){} }
            p.userData.baseMap = p.map || null;
            p.userData.hadColor = sm ? sm.color.clone() : new THREE.Color('#cccccc');
            p.sheen = 0.0;
            p.roughness = p.roughness ?? 0.8;
            p.metalness = 0.0;
            return p;
          });
          o.material = Array.isArray(o.material) ? out : out[0];
          (Array.isArray(o.material)?o.material:[o.material]).forEach(mm=>editableMats.push(mm));
        }
      });

      // Center + scale to fit
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.6 / maxDim;
      model.scale.setScalar(scale);
      // recompute after scale
      const box2 = new THREE.Box3().setFromObject(model);
      const c2 = box2.getCenter(new THREE.Vector3());
      model.position.sub(c2);
      const box3 = new THREE.Box3().setFromObject(model);
      model.position.y -= box3.min.y;           // sit on ground
      ground.position.y = 0;

      scene.add(model);
      currentModel = model;

      // frame camera
      const h = box3.max.y - box3.min.y;
      controls.target.set(0, h*0.5, 0);
      camera.position.set(0, h*0.55, 4.0);
      controls.update();

      document.getElementById('polyPill').innerHTML = 'Maillage <b>'+ Math.round(triCount).toLocaleString('fr-FR') +' tri.</b>';
      applyMaterial(activeMat, false);   // re-apply current fabric look
      applyColor(activeColor);
      setWireframe(wireframe);

      loader.classList.add('hidden');
    },
    (evt)=>{
      if(evt.total){ ltxt.textContent = 'Chargement · '+ Math.round(evt.loaded/evt.total*100) +'%'; }
    },
    (err)=>{
      console.error(err);
      ltxt.textContent = 'Erreur de chargement';
      document.getElementById('loaderTxt').style.color = '#e08585';
    }
  );
}

/* ============================================================
   MATERIAL / COLOR APPLICATION
============================================================ */
let activeMat = MATERIALS[0];
let activeColor = null;              // colorway override (null = use material hex)

function applyMaterial(mat, updateColor=true){
  activeMat = mat;
  if(updateColor) activeColor = null;
  const col = new THREE.Color(activeColor || mat.hex);
  editableMats.forEach(m=>{
    m.color.copy(col);
    m.roughness = mat.rough;
    m.metalness = 0.0;
    m.sheen = mat.sheen;
    m.sheenRoughness = 0.6;
    m.sheenColor = new THREE.Color(mat.sheenColor);
    m.clearcoat = mat.id==='soie' ? 0.25 : 0.0;
    m.needsUpdate = true;
  });
  updateFiche(mat);
  // reflect active state in UI
  document.querySelectorAll('.swatch').forEach(s=>s.classList.toggle('active', s.dataset.id===mat.id));
  if(updateColor){
    activeColor = null;
    document.querySelectorAll('.cw').forEach(c=>c.classList.remove('active'));
  }
}

function applyColor(hex){
  if(!hex) return;
  activeColor = hex;
  const col = new THREE.Color(hex);
  editableMats.forEach(m=>{ m.color.copy(col); m.needsUpdate = true; });
  document.querySelectorAll('.cw').forEach(c=>c.classList.toggle('active', c.dataset.hex===hex));
}

function setWireframe(on){
  wireframe = on;
  editableMats.forEach(m=>{ m.wireframe = on; m.needsUpdate = true; });
  document.getElementById('tglWire').classList.toggle('on', on);
}

function updateFiche(m){
  document.getElementById('ficheName').textContent = m.name;
  document.getElementById('ficheTag').textContent = m.tag;
  document.getElementById('ficheSw').style.background = activeColor || m.hex;
  document.getElementById('sComp').textContent = m.comp;
  document.getElementById('sWeight').textContent = m.weight;
  document.getElementById('sWeave').textContent = m.weave;
  document.getElementById('sDrape').textContent = m.drape;
  document.getElementById('sCare').textContent = m.care;
  document.getElementById('sSew').textContent = m.sew;
}

/* ============================================================
   BUILD UI
============================================================ */
// Garment list grouped by category
const gl = document.getElementById('garmentList');
let lastCat = null;
GARMENTS.forEach((g,i)=>{
  if(g.cat!==lastCat){
    const lb = document.createElement('div');
    lb.className='cat-label'; lb.textContent=g.cat;
    gl.appendChild(lb); lastCat=g.cat;
  }
  const b = document.createElement('button');
  b.className='garment'+(i===0?' active':'');
  b.innerHTML = `<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">${ICONS[g.cat]||ICONS['Chemises']}</svg></span>${g.name}`;
  b.onclick = ()=>{
    document.querySelectorAll('.garment').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('stTitle').textContent = g.name;
    loadGarment(g);
  };
  gl.appendChild(b);
});

// Materials
const mg = document.getElementById('matGrid');
MATERIALS.forEach((m,i)=>{
  const b = document.createElement('button');
  b.className='swatch'+(i===0?' active':'');
  b.dataset.id=m.id;
  b.innerHTML = `<div class="chip" style="background:${m.hex}"></div><div class="lbl"><b>${m.name}</b><span>${m.tag.split('·')[0].trim()}</span></div>`;
  b.onclick = ()=>applyMaterial(m, true);
  mg.appendChild(b);
});

// Colorways
const cwRow = document.getElementById('cwRow');
COLORWAYS.forEach(hex=>{
  const c = document.createElement('button');
  c.className='cw'; c.dataset.hex=hex;
  c.style.background=hex;
  c.onclick = ()=>applyColor(hex);
  cwRow.appendChild(c);
});

/* ============================================================
   TOOLBAR
============================================================ */
document.getElementById('tglAuto').onclick = (e)=>{
  controls.autoRotate = !controls.autoRotate;
  e.currentTarget.classList.toggle('on', controls.autoRotate);
};
document.getElementById('tglWire').onclick = ()=> setWireframe(!wireframe);
let hd=false;
document.getElementById('tglHD').onclick = (e)=>{
  hd=!hd;
  renderer.setPixelRatio(hd? Math.min(window.devicePixelRatio*1.5, 3) : Math.min(window.devicePixelRatio,2));
  renderer.toneMappingExposure = hd? 1.12 : 1.05;
  e.currentTarget.classList.toggle('on', hd);
  resize();
};
document.getElementById('btnReset').onclick = ()=>{
  if(!currentModel) return;
  const box = new THREE.Box3().setFromObject(currentModel);
  const h = box.max.y - box.min.y;
  controls.target.set(0, h*0.5, 0);
  camera.position.set(0, h*0.55, 4.0);
  controls.update();
};

// hide hint after first interaction
let hinted=false;
controls.addEventListener('start', ()=>{
  if(!hinted){ hinted=true; document.getElementById('hint').style.opacity='0'; }
});

/* ============================================================
   MODE SWITCHER
============================================================ */
document.querySelectorAll('#modes button').forEach(btn=>{
  btn.onclick = ()=>{
    document.querySelectorAll('#modes button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const mode = btn.dataset.mode;
    document.getElementById('ph-sketch').classList.toggle('show', mode==='sketch');
    document.getElementById('ph-ai').classList.toggle('show', mode==='ai');
    const sub = document.getElementById('stSub');
    if(mode==='studio') sub.textContent='Studio 3D · rotation 360°';
    else if(mode==='sketch'){ sub.textContent='Croquis 2D · table à dessin'; requestAnimationFrame(skResize); }
    else if(mode==='ai') sub.textContent='Générer IA · référence → rendu';
    // the 3D loader overlay must not intercept clicks in the 2D / IA panels
    if(mode!=='studio') document.getElementById('loader').classList.add('hidden');
  };
});

/* ============================================================
   EXPORT
============================================================ */
document.getElementById('btnPng').onclick = ()=>{
  renderer.render(scene, camera);
  const a=document.createElement('a');
  a.download = 'atelier-'+(document.getElementById('stTitle').textContent).replace(/\s+/g,'-').toLowerCase()+'.png';
  a.href = renderer.domElement.toDataURL('image/png');
  a.click();
};
document.getElementById('btnPdf').onclick = ()=>{
  // lightweight printable fiche in a new window
  const w = window.open('', '_blank');
  const img = renderer.domElement.toDataURL('image/png');
  const m = activeMat;
  const notes = document.getElementById('userNotes').value || '—';
  w.document.write(`<html><head><title>Fiche technique — Atelier</title>
  <style>body{font-family:Georgia,serif;color:#26252a;margin:40px;max-width:820px}
  h1{font-size:26px;margin:0} .tag{font-family:monospace;color:#b08d57;letter-spacing:.1em;text-transform:uppercase;font-size:11px}
  img{width:100%;max-width:420px;border:1px solid #ccc;border-radius:8px;margin:18px 0}
  table{width:100%;border-collapse:collapse;margin-top:10px} td{padding:8px 4px;border-bottom:1px solid #e5e0d6}
  td.k{color:#888;width:38%} .note{background:#f4f1ea;padding:14px;border-radius:8px;margin-top:14px;font-size:14px}
  </style></head><body>
  <div class="tag">Atelier · Studio</div>
  <h1>${document.getElementById('stTitle').textContent} — ${m.name}</h1>
  <img src="${img}">
  <table>
    <tr><td class="k">Composition</td><td>${m.comp}</td></tr>
    <tr><td class="k">Grammage</td><td>${m.weight}</td></tr>
    <tr><td class="k">Armure</td><td>${m.weave}</td></tr>
    <tr><td class="k">Tombé</td><td>${m.drape}</td></tr>
    <tr><td class="k">Entretien</td><td>${m.care}</td></tr>
  </table>
  <div class="note"><b>Recommandation couture</b><br>${m.sew}</div>
  <div class="note"><b>Annotations</b><br>${notes.replace(/\n/g,'<br>')}</div>
  </body></html>`);
  w.document.close();
  setTimeout(()=>w.print(), 400);
};

/* ============================================================
   RENDER LOOP
============================================================ */
function resize(){
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w/h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

function tick(){
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();

// initial load
loadGarment(GARMENTS[0]);

/* ============================================================
   2D SKETCH STUDIO
============================================================ */
const skCanvas = document.getElementById('sketch2d');
const skStageEl = skCanvas.parentElement;
const sctx = skCanvas.getContext('2d');
const baseCanvas = document.createElement('canvas');   // committed layer cache
const bctx = baseCanvas.getContext('2d');
let skDPR = 1, skW = 0, skH = 0;
let skStrokes = [], skRedo = [], skCur = null;
let skTool = 'pencil';          // pencil | marker | erase
let skStitch = 'trait';         // active stitch in Technique mode
let skPanel = 'draw';           // draw | tech
let skColor = '#26252a';
let skSize = 3;
let skSilhouette = 'buste';
const PAPER = '#e8e2d3';

const STITCHES = [
  { id:'trait',   name:'Trait continu' },
  { id:'droit',   name:'Point droit' },
  { id:'surjet',  name:'Surjet' },
  { id:'zigzag',  name:'Zigzag' },
  { id:'sellier', name:'Point sellier' },
  { id:'croix',   name:'Point de croix' },
  { id:'feston',  name:'Point de feston' },
  { id:'chainette',name:'Chaînette' },
];
const SK_COLORS = ['#26252a','#141317','#2b3a55','#b08d57','#8a2f3b','#3f5a3f','#7a4b2a','#6f7078','#c8bda0','#f4f1ea','#2a6b6b','#5a3a6b'];

/* -- geometry: resample a polyline into evenly spaced samples with tangent angle -- */
function resample(pts, step){
  if(pts.length<2) return pts.map(p=>({x:p.x,y:p.y,a:0}));
  const out=[]; let acc=0;
  out.push({x:pts[0].x,y:pts[0].y,a:Math.atan2(pts[1].y-pts[0].y,pts[1].x-pts[0].x)});
  for(let i=1;i<pts.length;i++){
    let x0=pts[i-1].x,y0=pts[i-1].y,x1=pts[i].x,y1=pts[i].y;
    let seg=Math.hypot(x1-x0,y1-y0); if(seg===0) continue;
    const ang=Math.atan2(y1-y0,x1-x0);
    while(acc+step<=seg){
      acc+=step; const t=acc/seg;
      out.push({x:x0+(x1-x0)*t,y:y0+(y1-y0)*t,a:ang});
    }
    acc-=seg;
  }
  return out;
}

/* -- smooth freehand path -- */
function drawSmooth(ctx, pts, color, size, erase){
  if(pts.length<1) return;
  ctx.save();
  ctx.lineJoin='round'; ctx.lineCap='round';
  ctx.strokeStyle=color; ctx.lineWidth=size;
  if(erase){ ctx.globalCompositeOperation='destination-out'; ctx.strokeStyle='rgba(0,0,0,1)'; }
  ctx.beginPath();
  ctx.moveTo(pts[0].x,pts[0].y);
  for(let i=1;i<pts.length-1;i++){
    const mx=(pts[i].x+pts[i+1].x)/2, my=(pts[i].y+pts[i+1].y)/2;
    ctx.quadraticCurveTo(pts[i].x,pts[i].y,mx,my);
  }
  if(pts.length>1){ const l=pts[pts.length-1]; ctx.lineTo(l.x,l.y); }
  else { ctx.lineTo(pts[0].x+0.1,pts[0].y+0.1); }
  ctx.stroke();
  ctx.restore();
}

/* -- render a stitch motif along a path -- */
function drawStitch(ctx, id, pts, color, size){
  if(id==='trait'){ drawSmooth(ctx, pts, color, Math.max(1.4,size*0.6), false); return; }
  const w = Math.max(1.2, size*0.5);
  const s = resample(pts, id==='chainette'? 11 : id==='croix'? 13 : id==='feston'? 12 : 8);
  ctx.save();
  ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=w;
  ctx.lineCap='round'; ctx.lineJoin='round';
  const amp = Math.max(3, size*0.9);
  for(let i=0;i<s.length;i++){
    const p=s[i], a=p.a, nx=Math.cos(a+Math.PI/2), ny=Math.sin(a+Math.PI/2), tx=Math.cos(a), ty=Math.sin(a);
    if(id==='droit'){                         // dashes with gaps
      if(i%2===0){ ctx.beginPath(); ctx.moveTo(p.x-tx*3,p.y-ty*3); ctx.lineTo(p.x+tx*3,p.y+ty*3); ctx.stroke(); }
    } else if(id==='surjet'){                  // diagonal ticks ////
      ctx.beginPath();
      ctx.moveTo(p.x-tx*3+nx*amp, p.y-ty*3+ny*amp);
      ctx.lineTo(p.x+tx*3-nx*amp, p.y+ty*3-ny*amp);
      ctx.stroke();
    } else if(id==='zigzag'){                   // continuous zigzag
      const off = (i%2===0? amp : -amp);
      if(i===0){ ctx.beginPath(); ctx.moveTo(p.x+nx*off,p.y+ny*off); }
      else ctx.lineTo(p.x+nx*off,p.y+ny*off);
      if(i===s.length-1) ctx.stroke();
    } else if(id==='sellier'){                  // slanted stitches ///
      ctx.beginPath();
      ctx.moveTo(p.x-tx*2+nx*amp*0.6, p.y-ty*2+ny*amp*0.6);
      ctx.lineTo(p.x+tx*4-nx*amp*0.6, p.y+ty*4-ny*amp*0.6);
      ctx.stroke();
    } else if(id==='croix'){                    // X marks
      ctx.beginPath();
      ctx.moveTo(p.x-tx*3+nx*amp,p.y-ty*3+ny*amp); ctx.lineTo(p.x+tx*3-nx*amp,p.y+ty*3-ny*amp);
      ctx.moveTo(p.x-tx*3-nx*amp,p.y-ty*3-ny*amp); ctx.lineTo(p.x+tx*3+nx*amp,p.y+ty*3+ny*amp);
      ctx.stroke();
    } else if(id==='feston'){                   // blanket stitch ⊐
      ctx.beginPath();
      ctx.moveTo(p.x+nx*amp,p.y+ny*amp);
      ctx.lineTo(p.x,p.y);
      const nxt=s[Math.min(i+1,s.length-1)];
      ctx.lineTo(nxt.x,nxt.y);
      ctx.stroke();
    } else if(id==='chainette'){                // chain of ovals
      ctx.beginPath();
      ctx.ellipse(p.x,p.y,5,amp*0.7,a,0,Math.PI*2);
      ctx.stroke();
    }
  }
  // baseline guide for stitches that sit on a seam
  if(id==='droit'||id==='surjet'||id==='sellier'){
    ctx.globalAlpha=0.28; drawSmooth(ctx, pts, color, w*0.7, false); ctx.globalAlpha=1;
  }
  ctx.restore();
}

function renderStroke(ctx, st){
  if(st.tool==='erase'){ drawSmooth(ctx, st.pts, '#000', st.size*2.2, true); return; }
  if(st.tool==='marker'){
    ctx.save(); ctx.globalAlpha=0.55;
    drawSmooth(ctx, st.pts, st.color, st.size*2.4, false);
    ctx.restore(); return;
  }
  if(st.stitch && st.stitch!=='trait'){ drawStitch(ctx, st.stitch, st.pts, st.color, st.size*2); return; }
  drawSmooth(ctx, st.pts, st.color, st.size, false);
}

/* -- silhouette croquis -- */
function drawSilhouette(ctx){
  if(skSilhouette==='none') return;
  const W=skW,H=skH, cx=W/2, top=H*0.10, bot=H*0.92, hh=bot-top;
  ctx.save();
  ctx.strokeStyle='rgba(40,37,42,0.32)'; ctx.lineWidth=1.4; ctx.lineJoin='round';
  if(skSilhouette==='buste'){
    const shoulderY=top+hh*0.10, shoulderW=hh*0.24, waistY=top+hh*0.62, waistW=hh*0.14, neckW=hh*0.06, hipY=bot, hipW=hh*0.17;
    ctx.beginPath();
    ctx.moveTo(cx-neckW, top);                    // neck L
    ctx.lineTo(cx-shoulderW, shoulderY);           // shoulder L
    ctx.bezierCurveTo(cx-shoulderW*0.9, top+hh*0.34, cx-waistW, waistY-hh*0.08, cx-waistW, waistY);
    ctx.bezierCurveTo(cx-waistW, waistY+hh*0.12, cx-hipW, hipY-hh*0.05, cx-hipW, hipY);
    ctx.lineTo(cx+hipW, hipY);                      // hem
    ctx.bezierCurveTo(cx+hipW, hipY-hh*0.05, cx+waistW, waistY+hh*0.12, cx+waistW, waistY);
    ctx.bezierCurveTo(cx+waistW, waistY-hh*0.08, cx+shoulderW*0.9, top+hh*0.34, cx+shoulderW, shoulderY);
    ctx.lineTo(cx+neckW, top);                      // shoulder R
    ctx.bezierCurveTo(cx+neckW*0.5, top+hh*0.03, cx-neckW*0.5, top+hh*0.03, cx-neckW, top); // neckline
    ctx.stroke();
    // construction lines
    ctx.setLineDash([5,5]); ctx.strokeStyle='rgba(176,141,87,0.5)';
    ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(cx, hipY); ctx.stroke();         // center front
    ctx.beginPath(); ctx.moveTo(cx-waistW-6, waistY); ctx.lineTo(cx+waistW+6, waistY); ctx.stroke(); // waist
    ctx.beginPath(); ctx.moveTo(cx-shoulderW*0.55, top+hh*0.30); ctx.lineTo(cx-waistW*0.9, waistY); // princess L
    ctx.moveTo(cx+shoulderW*0.55, top+hh*0.30); ctx.lineTo(cx+waistW*0.9, waistY); ctx.stroke();
  } else if(skSilhouette==='robe'){
    const shoulderY=top+hh*0.09, shoulderW=hh*0.20, waistY=top+hh*0.42, waistW=hh*0.11, neckW=hh*0.05, hemW=hh*0.40;
    ctx.beginPath();
    ctx.moveTo(cx-neckW, top);
    ctx.lineTo(cx-shoulderW, shoulderY);
    ctx.bezierCurveTo(cx-shoulderW, top+hh*0.26, cx-waistW, waistY-hh*0.05, cx-waistW, waistY);
    ctx.bezierCurveTo(cx-waistW-hh*0.02, waistY+hh*0.2, cx-hemW, bot-hh*0.08, cx-hemW, bot);
    ctx.quadraticCurveTo(cx, bot+hh*0.03, cx+hemW, bot);
    ctx.bezierCurveTo(cx+hemW, bot-hh*0.08, cx+waistW+hh*0.02, waistY+hh*0.2, cx+waistW, waistY);
    ctx.bezierCurveTo(cx+waistW, waistY-hh*0.05, cx+shoulderW, top+hh*0.26, cx+shoulderW, shoulderY);
    ctx.lineTo(cx+neckW, top);
    ctx.bezierCurveTo(cx+neckW*0.5, top+hh*0.03, cx-neckW*0.5, top+hh*0.03, cx-neckW, top);
    ctx.stroke();
    ctx.setLineDash([5,5]); ctx.strokeStyle='rgba(176,141,87,0.5)';
    ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(cx, bot); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx-waistW-6, waistY); ctx.lineTo(cx+waistW+6, waistY); ctx.stroke();
  }
  ctx.restore();
}

function rebuildBase(){
  bctx.setTransform(1,0,0,1,0,0);
  bctx.clearRect(0,0,baseCanvas.width,baseCanvas.height);
  bctx.scale(skDPR,skDPR);
  bctx.fillStyle=PAPER; bctx.fillRect(0,0,skW,skH);
  // subtle grid (patron paper)
  bctx.save(); bctx.strokeStyle='rgba(40,37,42,0.05)'; bctx.lineWidth=1;
  for(let x=0;x<skW;x+=26){ bctx.beginPath(); bctx.moveTo(x,0); bctx.lineTo(x,skH); bctx.stroke(); }
  for(let y=0;y<skH;y+=26){ bctx.beginPath(); bctx.moveTo(0,y); bctx.lineTo(skW,y); bctx.stroke(); }
  bctx.restore();
  drawSilhouette(bctx);
  skStrokes.forEach(st=>renderStroke(bctx, st));
  paint();
}
function paint(){
  sctx.setTransform(1,0,0,1,0,0);
  sctx.clearRect(0,0,skCanvas.width,skCanvas.height);
  sctx.drawImage(baseCanvas,0,0);
  if(skCur){ sctx.save(); sctx.scale(skDPR,skDPR); renderStroke(sctx, skCur); sctx.restore(); }
  updateUndo();
}
function skResize(){
  skDPR=Math.min(window.devicePixelRatio||1,2);
  skW=skStageEl.clientWidth; skH=skStageEl.clientHeight;
  [skCanvas,baseCanvas].forEach(c=>{ c.width=skW*skDPR; c.height=skH*skDPR; });
  rebuildBase();
}

/* -- pointer handling -- */
function skPos(e){ const r=skCanvas.getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; }
let skDrawing=false;
skCanvas.addEventListener('pointerdown', e=>{
  skDrawing=true; skCanvas.setPointerCapture(e.pointerId);
  skCur={ tool:skTool, stitch: skPanel==='tech'?skStitch:null, color:skColor, size:skSize, pts:[skPos(e)] };
});
skCanvas.addEventListener('pointermove', e=>{
  if(!skDrawing) return;
  const p=skPos(e), last=skCur.pts[skCur.pts.length-1];
  if(Math.hypot(p.x-last.x,p.y-last.y) < 1.4) return;
  skCur.pts.push(p); paint();
});
function endStroke(){
  if(!skDrawing) return; skDrawing=false;
  if(skCur && skCur.pts.length){ skStrokes.push(skCur); skRedo=[]; }
  skCur=null; rebuildBase();
}
skCanvas.addEventListener('pointerup', endStroke);
skCanvas.addEventListener('pointercancel', endStroke);
skCanvas.addEventListener('pointerleave', ()=>{ if(skDrawing) endStroke(); });

/* -- undo / redo / clear / save -- */
function updateUndo(){
  document.getElementById('skUndo').disabled = skStrokes.length===0;
  document.getElementById('skRedo').disabled = skRedo.length===0;
}
document.getElementById('skUndo').onclick=()=>{ if(skStrokes.length){ skRedo.push(skStrokes.pop()); rebuildBase(); } };
document.getElementById('skRedo').onclick=()=>{ if(skRedo.length){ skStrokes.push(skRedo.pop()); rebuildBase(); } };
document.getElementById('skClear').onclick=()=>{ if(skStrokes.length && confirm('Effacer tout le croquis ?')){ skRedo=skStrokes.slice(); skStrokes=[]; rebuildBase(); } };
document.getElementById('skSave').onclick=()=>{
  const a=document.createElement('a');
  a.download='atelier-croquis.png';
  a.href=baseCanvas.toDataURL('image/png'); a.click();
};

/* -- build sketch UI -- */
const skStitchesEl=document.getElementById('skStitches');
STITCHES.forEach((s,i)=>{
  const b=document.createElement('button');
  b.className='sk-st'+(i===0?' active':''); b.dataset.id=s.id;
  const c=document.createElement('canvas'); c.width=40;c.height=16;
  const g=c.getContext('2d'); g.fillStyle='#12110f'; g.fillRect(0,0,40,16);
  const line=[{x:4,y:8},{x:14,y:8},{x:26,y:8},{x:36,y:8}];
  drawStitch(g, s.id, line, '#d8b57a', 6);
  b.appendChild(c);
  const sp=document.createElement('span'); sp.textContent=s.name; b.appendChild(sp);
  b.onclick=()=>{ skStitch=s.id; document.querySelectorAll('.sk-st').forEach(x=>x.classList.remove('active')); b.classList.add('active'); };
  skStitchesEl.appendChild(b);
});
const skColorsEl=document.getElementById('skColors');
SK_COLORS.forEach((hex,i)=>{
  const b=document.createElement('button');
  b.className='sk-col'+(i===0?' active':''); b.style.background=hex;
  b.onclick=()=>{ skColor=hex; document.querySelectorAll('.sk-col').forEach(x=>x.classList.remove('active')); b.classList.add('active'); };
  skColorsEl.appendChild(b);
});
document.querySelectorAll('.sk-t').forEach(b=>{
  b.onclick=()=>{ skTool=b.dataset.tool; document.querySelectorAll('.sk-t').forEach(x=>x.classList.remove('active')); b.classList.add('active'); };
});
document.querySelectorAll('#skMode button').forEach(b=>{
  b.onclick=()=>{
    skPanel=b.dataset.m;
    document.querySelectorAll('#skMode button').forEach(x=>x.classList.remove('active')); b.classList.add('active');
    document.getElementById('skDrawTools').style.display = skPanel==='draw'?'flex':'none';
    document.getElementById('skStitchGroup').style.display = skPanel==='tech'?'flex':'none';
  };
});
document.getElementById('skSize').oninput=e=>{ skSize=+e.target.value; };
document.getElementById('skSilhouette').onchange=e=>{ skSilhouette=e.target.value; rebuildBase(); };

// resize sketch canvas when it becomes visible / window changes
window.addEventListener('resize', ()=>{ if(document.getElementById('ph-sketch').classList.contains('show')) skResize(); });
let skInit=false;

// signal successful boot for the connectivity fallback watchdog
window.__ATELIER_OK = true;
</script>
</body>
</html>

```
