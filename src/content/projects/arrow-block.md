---
title: "Arrow Block"
summary: "Jeu de réflexion en 3D pour téléphone : 240 niveaux vérifiés par un solveur, une version web en three.js, puis une application Flutter au moteur 3D maison."
teaser: "Jeu de réflexion en 3D : 240 niveaux vérifiés par un solveur."
tags: ["JavaScript", "three.js", "Capacitor", "Flutter", "Dart", "Android"]
kind: "game"
status: "en-cours"
team: "Projet personnel"
year: 2026
order: 4
cover: cube
featured: true
demo:
  src: "/demos/arrow-block/"
  caption: "Faire sortir tous les cubes, chacun dans le sens de sa flèche ; un cube qui en heurte un autre coûte un cœur. Toucher ou cliquer un cube pour le lancer, glisser pour tourner la forme. Au clavier : flèches pour tourner, Tab pour choisir un cube, Entrée pour le lancer, + et − pour zoomer, Échap pour la pause."
role:
  - "Conception du jeu : règles, douze mondes et leurs mécaniques, progression, missions et boutique cosmétique."
  - "Pilotage du développement avec une IA (Claude Opus 5.5) : consignes, choix techniques, relecture et validation de chaque étape."
  - "Développement de la version web, de son générateur de niveaux et de son solveur."
  - "Emballage Android avec Capacitor, puis réécriture complète en Flutter."
  - "Tests et mesures de performance sur téléphone."
ac: ["AC21.02", "AC21.04"]
learned:
  - "Travailler avec une IA de code : cadrer sa tâche, vérifier ce qu’elle produit, garder la main sur les décisions."
  - "Écrire un rendu 3D sans moteur : projection, tri des faces, éclairage et textures dessinés à la main."
  - "Traduire un programme d’un langage à l’autre sans changer son résultat, vérifié par des références communes."
  - "Mesurer la fluidité d’une application sur un vrai téléphone plutôt que de la supposer."
  - "Garder une seule source pour les niveaux et les textes, et générer le reste à partir d’elle."
---

## Contexte

Projet personnel commencé en 2026, en parallèle de ma deuxième année de BUT.
Arrow Block est un jeu de réflexion en 3D : une forme faite de cubes fléchés,
à défaire en lançant les cubes dans le bon ordre. Un cube part dans le sens de
sa flèche ; s'il en heurte un autre, le joueur perd un cœur. Né en page web,
le jeu est devenu une application pour téléphone.

## Objectifs

- Un jeu complet : 12 mondes de 20 niveaux, un défi du jour, des missions et
  des pièces de puzzle à collectionner, sans publicité ni achat.
- Des niveaux toujours faisables, de difficulté croissante.
- Une application fluide sur téléphone, en 11 langues, et une démo jouable
  ici, tirée de la même source.
- Découvrir ce qu'une IA de code permet sur un projet complet, et apprendre à
  m'en servir.

## Démarche : un projet mené avec l'IA

J'ai mené ce projet avec Claude Opus 5.5, d'Anthropic, d'abord en conversation
puis dans Claude Code, un agent qui lit le dépôt, écrit le code et lance les
tests. Un choix délibéré : voir jusqu'où va cette technologie sur un vrai
projet, et apprendre à l'utiliser dès maintenant.

L'IA a écrit l'essentiel du code et proposé des solutions ; je décidais de ce
que le jeu devait être, je choisissais parmi ses propositions et je validais
chaque étape, par relecture et essai sur mon téléphone. Trois règles tenaient
le projet :

- un document de passation, relu par l'IA à chaque session : décisions,
  consignes, pièges déjà rencontrés ;
- des vérifications automatiques plutôt que la confiance : empreinte des
  niveaux, comparaison des versions JavaScript et Dart, tests sur le téléphone
  ;
- des mesures réelles, images par seconde ou poids de l'application, pour
  juger une proposition.

J'en retiens que l'IA accélère énormément l'écriture du code, mais qu'elle ne
sait pas ce qui compte pour le projet et peut se tromper avec aplomb. Le
métier se déplace vers la spécification, les tests et la relecture critique,
et je reste responsable de comprendre et de reprendre le code livré.

## Réalisation

### Version web

Le jeu est écrit en JavaScript, sans framework, avec three.js pour la 3D. Un
générateur construit les 240 niveaux à partir d'une graine, et un solveur
vérifie que chacun se termine ; une empreinte des 120 premiers, contrôlée par
l'intégration continue, garantit qu'une modification ne change pas les niveaux
déjà joués. Musique et effets sonores sont générés par le navigateur, sans
fichier son.

La caméra se cadre seule. La première version tournait sans cesse et cachait
parfois les cubes jouables ; la seconde lance des rayons dans la grille pour
mesurer ce que le joueur voit, et choisit la meilleure vue parmi 96. Sur les
240 niveaux, les rotations passent de 369 à 7.

### Application Android

Une première version emballait la page web pour Android avec Capacitor, afin
d'avoir des joueurs tôt. L'application définitive est réécrite en Flutter,
avec un rendu 3D maison sur le canevas : projection des cubes, tri de
l'arrière vers l'avant, éclairage et flèches en texture, en un seul appel de
dessin. La logique, traduite en Dart ligne à ligne, est comparée champ par
champ à la version JavaScript sur les 240 niveaux, et la sauvegarde est
commune aux deux applications.

### Démo

La démo ci-dessus est la version web réduite à trois niveaux, dans un cadre
isolé qui ne communique avec la page que par messages. Elle se joue aussi au
clavier.

## Résultats

Sur un Samsung Galaxy S23, le plus gros niveau (216 cubes) tourne à 120 images
par seconde, une image prenant environ 2 ms sur les 8 disponibles. Le jeu est
traduit en 11 langues, et sa logique est testée en JavaScript, en Dart et sur
le téléphone. Ce projet m'a appris à mesurer avant d'optimiser, à vérifier une
réécriture par des références plutôt qu'à l'œil, et à travailler avec une IA
sans lui confier mon jugement.
