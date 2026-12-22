---
title: "Musigma"
summary: "Musigma est une application de bureau en Java pour organiser un festival de musique. J'ai dirigé l'équipe de six en 2024. J'ai repris et terminé l'application seul en 2026."
teaser: "Application Java pour organiser un festival de musique."
tags: ["Java", "JavaFX", "CalendarFX", "UML", "SpotBugs", "PMD"]
kind: "desktop-app"
status: "termine"
team: "En équipe de 6"
year: 2024
reworked: 2026
order: 5
cover: uml
featured: true
links:
  repo: "https://github.com/aravenad/musigma"
role:
  - "J'étais chef de projet. J'ai réparti le travail entre les six membres et suivi les rendus. J'ai validé le dossier de conception, le rapport de mathématiques et l'application."
  - "J'ai écrit la note de cadrage avec trois camarades : besoins, analyse des risques et répartition des rôles."
  - "J'ai fait le diagramme de classes métier et analysé la gestion des tâches par les graphes, chaque fois avec un camarade."
  - "J'ai développé les interfaces avec un camarade : fenêtre principale, menu des espaces, planning des concerts, écrans des stocks et des tickets. Les champs de saisie sont contrôlés."
  - "J'ai participé au persona, au logo, au Lean Canvas et aux pitchs en français et en anglais."
  - "En 2026, j'ai repris toute l'application seul : audit du code, corrections, cas d'utilisation terminés, tests et ergonomie."
sae: ["2.01", "2.02", "2.05", "2.06"]
ac: ["AC11.01", "AC11.02", "AC11.03", "AC11.04", "AC12.01", "AC12.03", "AC15.01", "AC15.02", "AC15.03", "AC16.03", "AC16.04"]
learned:
  - "Modéliser un logiciel en UML avant de le coder : cas d'utilisation décrits, diagrammes de classes, de séquence et d'objets."
  - "Construire une application de bureau en Java et JavaFX selon l'architecture MVC."
  - "Cadrer un projet : risques notés et classés dans une matrice de criticité, rôles répartis avec la méthode RACI."
  - "Répartir le travail d'une équipe pour limiter les dépendances entre ses membres."
  - "Traduire un problème de gestion en programme linéaire et le résoudre."
  - "Reprendre un code existant : tests écrits avant chaque correction, analyse statique avec SpotBugs et PMD."
---

## Contexte

Musigma est le projet de fin de première année de BUT, d'avril à juin 2024.
Cette « Méga SAÉ » réunissait quatre SAÉ, du développement d'une application à
l'organisation d'un travail d'équipe. Elle demandait environ 100 heures par
étudiant. Le sujet était une application de bureau qui aide des organisateurs
d'événements à piloter leur projet. Nous avons choisi les festivals de
musique.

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
classait les cas d'utilisation par priorité. Elle notait douze risques avant
et après atténuation, dans une matrice de criticité. Elle répartissait les
rôles avec la méthode RACI.

### Phase 2 : conception

Le [dossier de
conception](https://github.com/aravenad/musigma/blob/master/conception/dossier-de-conception.pdf)
décrivait les cas d'utilisation et l'architecture en UML. Le [document des
interfaces](https://github.com/aravenad/musigma/blob/master/conception/conception-des-interfaces.pdf)
allait des personas aux maquettes. Nous avons vérifié les maquettes avec des
critères ergonomiques.

Nous avons aussi modélisé la vente des tickets comme un [programme
linéaire](https://github.com/aravenad/musigma/blob/master/conception/optimisation-des-ventes.pdf).
Sur notre exemple, elle rapporte au plus 205 000 €. Nous avons trouvé ce
résultat sur un graphique, puis nous l'avons confirmé en R.

### Phase 3 : développement

L'application est écrite en Java avec JavaFX, en MVC. Le planning utilise
CalendarFX. Nous avions réparti le travail par couche. Chaque partie attendait
l'autre et nous avons pris du retard. La programmation en binôme nous a
ensuite donné une vision commune du code. Le projet s'est terminé le 21 juin
2024 par une démonstration et un pitch en anglais.

## Reprise en 2026

En octobre 2026, j'ai repris l'application seul pour la rendre conforme à
notre conception. La version de 2024 n'exécutait aucun de ses tests. Elle
n'avait pas d'écran pour les artistes. Son optimisation des ventes donnait un
résultat faux.

- **La fiabilité** : plus de 80 tests s'exécutent. J'ai reproduit chaque
  défaut par un test avant de le corriger. SpotBugs et PMD analysent le code.
- **Les fonctionnalités** : les cas prioritaires sont terminés. Le planning
  refuse deux concerts en même temps sur la même scène. L'optimisation
  retrouve les 205 000 € du modèle.
- **L'ergonomie** : j'ai ajouté un thème sombre, le zoom, une aide
  contextuelle et des raccourcis clavier. J'ai refait le guide. L'application
  distribuable ne démarrait pas. Elle fonctionne maintenant sous Windows,
  Linux et macOS.

## Résultats

Musigma couvre tous les cas d'utilisation prioritaires de notre conception, de
la création du festival à la prévision des recettes. Comme chef de projet,
j'ai retenu notre erreur d'organisation. Il fallait répartir le travail par
module complet : personne n'aurait attendu les autres.
