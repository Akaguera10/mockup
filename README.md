# Atelier — Studio de design & stylisme de costumes

Application web de design de mode pour une marque classique et élégante.
Trois moteurs combinés : **Studio 3D**, **Croquis 2D**, **Générer IA**.

L'app tient dans un seul fichier : **`studio-3d.html`**, à ouvrir dans le même dossier que les modèles `.glb`.

## Lancer

```bash
python3 -m http.server
# puis http://localhost:8000/studio-3d.html
```

Servir en HTTP (pas `file://`) pour que les modules ES et les `.glb` se chargent.
Le Studio 3D nécessite un accès internet (three.js via CDN) ; le Croquis 2D marche hors-ligne.

## Reprendre le développement

Voir **[CLAUDE.md](./CLAUDE.md)** : état actuel, architecture, carte du code, feuille de route et conventions.
