---
title: "Musigma"
summary: "Application de bureau en Java pour organiser un festival de musique, menée comme chef de projet d'une équipe de six, reprise et terminée en 2026."
teaser: "Application Java pour organiser un festival de musique."
tags: ["Java", "JavaFX", "CalendarFX", "UML", "SpotBugs", "PMD"]
kind: "desktop-app"
status: "termine"
team: "En équipe de 6"
year: 2024
order: 5
cover: uml
featured: true
links:
  repo: "https://github.com/aravenad/musigma"
role:
  - "Chef de projet : répartition du travail entre les six membres, suivi des rendus, validation du dossier de conception, du rapport de mathématiques et de l’application."
  - "Note de cadrage, avec trois camarades : besoins, analyse des risques et répartition des rôles."
  - "Diagramme de classes métier et analyse de la gestion des tâches par les graphes, chacun avec un camarade."
  - "Développement des interfaces avec un camarade : fenêtre principale et menu des espaces, planning des concerts, écrans des stocks et des tickets, champs de saisie contrôlés."
  - "Participation au persona, au logo, au Lean Canvas et aux pitchs en français et en anglais."
  - "En 2026, reprise seul de toute l’application : audit du code, corrections, cas d’utilisation terminés, tests et ergonomie."
sae: ["2.01", "2.02", "2.05", "2.06"]
ac: ["AC11.01", "AC11.02", "AC11.03", "AC11.04", "AC12.01", "AC12.03", "AC15.01", "AC15.02", "AC15.03", "AC16.03", "AC16.04"]
learned:
  - "Modéliser un logiciel en UML avant de le coder : cas d’utilisation décrits, diagrammes de classes, de séquence et d’objets."
  - "Construire une application de bureau en Java et JavaFX selon l’architecture MVC."
  - "Cadrer un projet : risques notés et classés dans une matrice de criticité, rôles répartis avec la méthode RACI."
  - "Répartir le travail d’une équipe pour limiter les dépendances entre ses membres."
  - "Traduire un problème de gestion en programme linéaire et le résoudre."
  - "Reprendre un code existant : tests écrits avant chaque correction, analyse statique avec SpotBugs et PMD."
---

## Contexte

Projet de fin de première année de BUT, d'avril à juin 2024. Cette « Méga SAÉ
» réunissait quatre SAÉ, du développement d'une application à l'organisation
d'un travail d'équipe, pour environ 100 heures par étudiant. Le sujet : une
application de bureau qui aide des organisateurs d'événements à piloter leur
projet. Nous avons choisi les festivals de musique et appelé l'application
**Musigma**.

## Objectifs

- Créer un festival : dates, lieu, surface, prix de location et scènes.
- Engager des artistes et planifier leurs représentations sans chevauchement.
- Définir des types de tickets, avec leurs prix et leurs avantages, et en
  déduire les stocks nécessaires.
- Simuler les recettes et trouver la vente de tickets la plus rentable.

## Réalisation

### Phase 1 : cadrage

La [note de
cadrage](https://github.com/aravenad/musigma/blob/master/conception/note-de-cadrage.pdf)
classait les cas d'utilisation par priorité et notait douze risques avant et
après atténuation, dans une matrice de criticité. Les rôles étaient répartis
avec la méthode RACI.

### Phase 2 : conception

Le [dossier de
conception](https://github.com/aravenad/musigma/blob/master/conception/dossier-de-conception.pdf)
détaillait les cas d'utilisation et l'architecture en UML ; le [document des
interfaces](https://github.com/aravenad/musigma/blob/master/conception/conception-des-interfaces.pdf)
menait des personas aux maquettes, vérifiées avec des critères ergonomiques.
Nous avons aussi modélisé la vente des tickets comme un [programme
linéaire](https://github.com/aravenad/musigma/blob/master/conception/optimisation-des-ventes.pdf)
: sur notre exemple, elle rapporte au plus 205 000 €, un résultat trouvé
graphiquement puis confirmé en R.

### Phase 3 : développement

L'application est écrite en Java avec JavaFX, en MVC, et le planning s'appuie
sur CalendarFX. Réparti par couche, le travail a pris du retard, chaque partie
attendant l'autre ; la programmation en binôme nous a ensuite donné une vision
commune du code. Le projet s'est conclu le 21 juin 2024 par une démonstration
et un pitch en anglais.

## Reprise en 2026

En octobre 2026, j'ai repris l'application seul pour la rendre conforme à
notre conception : la version de 2024 n'exécutait aucun de ses tests, n'avait
pas d'écran pour les artistes, et son optimisation des ventes donnait un
résultat faux.

- **La fiabilité** : plus de 80 tests, qui s'exécutent enfin ; chaque défaut
  est d'abord reproduit par un test, et SpotBugs et PMD analysent le code.
- **Les fonctionnalités** : les cas prioritaires sont terminés. Le planning
  refuse deux concerts en même temps sur la même scène, et l'optimisation
  retrouve les 205 000 € du modèle.
- **L'ergonomie** : thème sombre, zoom, aide contextuelle, raccourcis clavier
  et guide refait. L'application distribuable, qui ne démarrait pas,
  fonctionne sous Windows, Linux et macOS.

## Résultats

Musigma couvre tous les cas d'utilisation prioritaires de notre conception, de
la création du festival à la prévision des recettes. Comme chef de projet,
j'ai retenu notre erreur d'organisation : répartir le travail par module
complet aurait évité que chacun attende les autres. La reprise m'a appris à
sécuriser par des tests un code que je n'avais pas entièrement écrit, avant de
le modifier.
