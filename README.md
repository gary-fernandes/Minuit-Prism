# Minuit Prism

**Français** · [English](README.en.md)

Minuit Prism est un thème sombre pour Steam. Quand vous ouvrez la fiche d’un jeu, le bouton **Jouer**, les cartes d’activité et leurs bordures reprennent une teinte de sa bannière. La liste de jeux, la navigation et la fenêtre **Contacts et chat** partagent le même style.

## Installation avec le .exe sous Windows

1. Vérifiez que **Steam → Millennium** apparaît dans le client. Si vous découvrez Millennium, suivez l’étape **Installer Steam et Millennium** ci-dessous.
2. Téléchargez et ouvrez l’installateur du thème. Il présélectionne le dossier Steam quand il le détecte. Choisissez le dossier contenant `steam.exe`, puis confirmez la destination. [Télécharger Minuit-Prism-Setup.exe](https://github.com/gary-fernandes/Minuit-Prism/raw/refs/heads/main/installer/Minuit-Prism-Setup.exe)
3. Quittez Steam via **Steam → Quitter**, rouvrez-le et activez **Minuit** dans **Steam → Millennium → Thèmes**.

L’exécutable est distribué sans signature numérique. Son code source et le script de compilation PowerShell sont disponibles dans le [dossier installer](installer/).

## Installation manuelle sur Windows

Il vous faut le client Steam pour Windows et Millennium, qui charge le thème dans Steam. Toute l’installation se fait avec l’Explorateur de fichiers. Si **Millennium** figure déjà dans le menu **Steam**, passez directement à l’étape 2.

### 1. Installer Steam et Millennium

1. Si nécessaire, installez Steam, ouvrez-le une première fois et laissez-le terminer sa mise à jour. [Télécharger Steam](https://store.steampowered.com/about/)
2. Quittez le client via **Steam → Quitter**. Téléchargez puis lancez `MillenniumInstaller-Windows.exe` depuis la documentation officielle. Suivez les étapes de l’installateur pour votre installation de Steam. [Installer Millennium pour Windows](https://docs.steambrew.app/users/getting-started/installation)
3. Ouvrez Steam et vérifiez que le menu **Steam → Millennium** est disponible.

### 2. Copier le thème

1. Téléchargez le thème, puis faites un clic droit sur le ZIP et choisissez **Extraire tout**. [Télécharger Minuit Prism (.zip)](https://github.com/gary-fernandes/Minuit-Prism/archive/refs/heads/main.zip)
2. Dans les fichiers extraits, ouvrez le dossier qui contient directement `skin.json`. Créez un dossier **Minuit** et copiez-y les cinq fichiers indiqués dans le schéma ci-dessous.
3. Ouvrez le dossier de Steam qui contient `steam.exe`. Par défaut, il se trouve dans `C:\Program Files (x86)\Steam`. Ouvrez ensuite `millennium\themes` et placez-y le dossier **Minuit**. [Emplacements officiels de Millennium](https://docs.steambrew.app/users/getting-started/structure)

Avant de relancer Steam, vérifiez que les cinq fichiers du thème se trouvent à ce niveau. Le README peut rester à côté.

```text
Steam/
└── millennium/
    └── themes/
        └── Minuit/
            ├── skin.json
            ├── Minuit.css
            ├── Profile.css
            ├── Contacts.css
            └── palette.js
```

### 3. Activer le thème

1. Quittez complètement Steam via **Steam → Quitter**, puis rouvrez-le.
2. Ouvrez **Steam → Millennium → Thèmes** (*Themes* en anglais). Sélectionnez **Minuit**, le nom affiché par le gestionnaire, puis activez-le. Acceptez le rechargement si Millennium le propose.
3. Dans la **Bibliothèque**, ouvrez une fiche de jeu. Le bouton **Jouer** ou **Installer** doit être arrondi. Passez à un jeu dont la bannière a une couleur très différente pour voir l’accent changer.

## Si le résultat attendu ne s’affiche pas

| Symptôme | Vérification |
| --- | --- |
| Le menu Millennium est absent | Vérifiez que l’installateur a ciblé le dossier du `steam.exe` que vous lancez, puis quittez et rouvrez Steam. |
| Minuit manque dans la liste des thèmes | Ouvrez `millennium\themes\Minuit`. Vous devez y voir immédiatement `skin.json`. Si vous voyez encore un dossier `Minuit-Prism-main`, remontez son contenu d’un niveau puis relancez Steam. |
| Les boutons sont arrondis, mais deux jeux ont la même couleur | Essayez deux bannières plus contrastées. Des illustrations proches peuvent produire la même teinte. Si la bannière est trop neutre ou illisible, le thème utilise une couleur de secours. |

## Mettre à jour ou retirer Minuit Prism

**Mise à jour.** Quittez Steam, téléchargez et extrayez le dernier ZIP, puis copiez les cinq fichiers du thème dans le dossier `Minuit` existant en acceptant leur remplacement. Rouvrez Steam.

**Désinstallation.** Dans **Steam → Millennium → Thèmes**, désactivez **Minuit** pour retrouver l’apparence par défaut. Pour retirer aussi ses fichiers, quittez Steam puis supprimez uniquement le dossier `millennium\themes\Minuit`.
