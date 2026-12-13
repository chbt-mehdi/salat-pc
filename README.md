# Salat PC

Horaires de prière et adhan automatique pour Windows.

![Salat PC : écran « Aujourd'hui »](docs/capture.png)

- Horaires du jour pour votre ville (source AlAdhan), avec calcul de secours hors connexion
- Adhan automatique à l'heure de chaque prière, fenêtre d'alerte, rappel avant la prière
- Volume par prière, mode discret en plein écran
- Mise à jour automatique

## Télécharger et installer

1. Téléchargez **[SalatPC-windows.zip](https://github.com/chbt-mehdi/salat-pc/releases/download/v1.2.1/SalatPC-windows.zip)** (environ 165 Mo, Windows 10 ou 11, 64 bits).
2. Faites un clic droit sur le fichier téléchargé, **Propriétés**, cochez **Débloquer** en bas, puis **OK**.
3. Faites un clic droit sur le fichier, **Extraire tout…**, et choisissez un dossier où l'app restera (par exemple `Documents`).
4. Ouvrez le dossier `SalatPC` et lancez **SalatPC.exe**.
5. Au premier lancement, choisissez votre ville, puis importez votre fichier d'adhan (MP3 ou WAV) dans l'onglet « Adhan & sons ». Aucun son n'est fourni avec l'application.

L'application n'est pas signée : Windows peut afficher « Windows a protégé votre ordinateur ». Cliquez sur **Informations complémentaires**, puis **Exécuter quand même**.

Pour que Salat PC démarre avec Windows, activez l'option dans l'onglet « Journal & système ».

## Mises à jour

Salat PC vérifie les nouvelles versions au démarrage puis toutes les 6 heures, les télécharge depuis cette page et les installe toute seule. Cette option se désactive dans l'onglet « Ville & calcul ».

## Désinstaller

Quittez Salat PC depuis l'icône près de l'horloge, puis supprimez le dossier `SalatPC`. Les réglages se trouvent dans `%APPDATA%\Salat PC`.

## Fichiers source

Le dossier [`source/`](source/) contient les fichiers de l'application et l'outil pour reconstruire une version.
