# PhotoBox

**Auteurs :** Romain Santilli, Eliot Schmitt, Erdal Cinar, Matteo Peiro

## Description

Mini-projet TypeScript utilisant l'API fetch et les promesses pour parcourir une galerie de photos depuis l'API PhotoBox de l'IUT Nancy Charlemagne.

## Fonctionnalités réalisées

### Exercice 1 – Afficher une image
- Récupération des données d'une photo via l'API (`loadPicture`)
- Affichage de l'image et de ses métadonnées (titre, description, type, dimensions) via un template Handlebars
- Affichage de la catégorie de la photo
- Affichage des commentaires associés

### Exercice 2 – Afficher une galerie de photos
- Chargement de la liste des photos depuis l'API (`load`)
- Affichage sous forme de vignettes en grille (3 colonnes)

### Exercice 3 – Navigation dans les galeries
- Pagination avec les boutons **prev**, **next**, **first**, **last**

### Exercice 4 – Affichage d'une photo depuis la galerie
- Clic sur une vignette pour afficher la photo en détail

### Exercice 5 (bonus) – Lightbox
- Affichage de la photo en plein écran au clic sur une vignette
- Navigation entre les photos (boutons ← →) sans quitter la lightbox
- Bouton de fermeture pour revenir à la galerie

## Technologies

- TypeScript
- ESBuild
- Handlebars
- API Fetch / Promesses
