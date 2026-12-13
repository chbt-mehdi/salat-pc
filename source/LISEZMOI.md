# Fichiers source de Salat PC

Le projet d'origine (TypeScript) a été perdu. Ce dossier contient la version de travail actuelle : le contenu de l'archive `app.asar` de l'application, tel qu'il est publié.

- `app/` : contenu de `app.asar` (version indiquée dans `app/package.json`).
  - `dist/main/main.cjs` : programme principal (lisible, sections marquées `// src/...`).
  - `dist/renderer/assets/index-*.js` : interface (React, code compacté).
  - `dist/popup/`, `dist/audio/`, `dist/preload/` : fenêtre d'adhan, lecteur audio, passerelles.
- `outils/asar_tool.py` : extrait et reconstruit `app.asar` (Python 3, sans dépendance).

## Publier une nouvelle version

1. Modifier les fichiers dans `app/` et augmenter `version` dans `app/package.json`.
2. Reconstruire l'archive à partir de l'`app.asar` d'une version publiée :
   `python outils/asar_tool.py pack ancien-app.asar app app.asar`
3. Créer une version GitHub dont l'étiquette est `vX.Y.Z` (identique à `version`) avec le fichier `app.asar` en pièce jointe.

Les applications installées téléchargent alors cette version et l'installent toutes seules.
