---
title: "Arrow Block"
summary: "Arrow Block est un jeu de réflexion en 3D pour téléphone. Un solveur vérifie ses 240 niveaux. Je l'ai écrit pour le web avec three.js, puis pour Android avec Flutter."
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
  caption: "Faites sortir tous les cubes. Chacun part dans le sens de sa flèche. Un cube qui en heurte un autre coûte un cœur. Touchez ou cliquez un cube pour le lancer, glissez pour tourner la forme. Au clavier : flèches pour tourner, Tab pour choisir un cube, Entrée pour le lancer, + et − pour zoomer, Échap pour la pause."
role:
  - "J'ai conçu le jeu : règles, douze mondes et leurs mécaniques, progression, missions et boutique cosmétique."
  - "J'ai piloté le développement avec une IA, Claude Opus 5.5. J'ai donné les consignes, fait les choix techniques, relu et validé chaque étape."
  - "J'ai développé la version web, son générateur de niveaux et son solveur."
  - "J'ai emballé le jeu pour Android avec Capacitor, puis réécrit toute l'application en Flutter."
  - "J'ai testé le jeu et mesuré ses performances sur téléphone."
ac: ["AC21.02", "AC21.04"]
learned:
  - "Travailler avec une IA de code : cadrer sa tâche, vérifier ce qu'elle produit, prendre les décisions."
  - "Écrire un rendu 3D sans moteur : projection, tri des faces, éclairage et textures dessinés à la main."
  - "Traduire un programme d'un langage à l'autre et vérifier que son résultat ne change pas."
  - "Mesurer la fluidité d'une application sur un vrai téléphone."
  - "Garder une seule source pour les niveaux et les textes, et générer le reste."
---

## Contexte

J'ai commencé ce projet personnel en 2026, pendant ma deuxième année de BUT.
Arrow Block est un jeu de réflexion en 3D. Le joueur défait une forme faite de
cubes fléchés. Il doit lancer les cubes dans le bon ordre. Un cube part dans
le sens de sa flèche. S'il en heurte un autre, le joueur perd un cœur. Le jeu
était d'abord une page web. C'est maintenant une application pour téléphone.

## Objectifs

- Créer un jeu complet : 12 mondes de 20 niveaux, un défi du jour, des
  missions et des pièces de puzzle à collectionner.
- N'y mettre ni publicité ni achat.
- Proposer des niveaux toujours faisables, de difficulté croissante.
- Obtenir une application fluide sur téléphone, en 11 langues.
- Publier ici une démo jouable, tirée de la même source.
- Découvrir ce qu'une IA de code permet sur un projet complet, et apprendre à
  m'en servir.

## Démarche : un projet mené avec l'IA

J'ai mené ce projet avec Claude Opus 5.5, d'Anthropic. J'ai commencé en
conversation, puis j'ai utilisé Claude Code. Cet agent lit le dépôt, écrit le
code et lance les tests. Je voulais tester les limites de cette technologie
sur un vrai projet.

L'IA a écrit l'essentiel du code et proposé des solutions. J'ai décidé ce que
le jeu devait être et choisi parmi ses propositions. J'ai relu et essayé
chaque étape sur mon téléphone avant de la valider. J'ai suivi trois règles :

- **Un document de passation** : l'IA le relit à chaque session. Il contient
  les décisions, les consignes et les pièges déjà rencontrés.
- **Des vérifications automatiques** : empreinte des niveaux, comparaison des
  versions JavaScript et Dart, tests sur le téléphone.
- **Des mesures réelles** : je juge une proposition aux images par seconde ou
  au poids de l'application.

L'IA accélère beaucoup l'écriture du code. Elle ne sait pas ce qui compte pour
le projet et elle peut se tromper. La spécification, les tests et la relecture
comptent donc davantage. Je dois comprendre le code livré et pouvoir le
reprendre.

## Réalisation

### Version web

Le jeu est écrit en JavaScript, sans framework, avec three.js pour la 3D. Un
générateur construit les 240 niveaux à partir d'une graine. Un solveur vérifie
que chacun se termine. L'intégration continue contrôle une empreinte des 120
premiers niveaux. Une modification ne peut donc pas changer les niveaux déjà
joués. Le navigateur génère la musique et les effets sonores, sans fichier
son.

La caméra se cadre seule. La première version tournait sans cesse et cachait
parfois les cubes jouables. La seconde lance des rayons dans la grille pour
mesurer ce que le joueur voit. Elle choisit la meilleure vue parmi 96. Sur les
240 niveaux, les rotations passent de 369 à 7.

### Application Android

J'ai d'abord emballé la page web pour Android avec Capacitor, afin d'avoir des
joueurs tôt. J'ai ensuite réécrit l'application en Flutter, avec un rendu 3D
maison sur le canevas. Ce rendu projette les cubes et les trie de l'arrière
vers l'avant. Il ajoute l'éclairage et les flèches en texture, en un seul
appel de dessin.

La logique est traduite en Dart ligne à ligne. Un test la compare champ par
champ à la version JavaScript sur les 240 niveaux. Les deux applications
partagent la même sauvegarde.

### Démo

La démo de cette page est la version web réduite à trois niveaux. Elle tourne
dans un cadre isolé, qui communique avec la page par messages. Elle se joue
aussi au clavier.

## Résultats

Sur un Samsung Galaxy S23, le plus gros niveau (216 cubes) tourne à 120 images
par seconde. Une image prend environ 2 ms sur les 8 disponibles. Le jeu est
traduit en 11 langues. Sa logique est testée en JavaScript, en Dart et sur le
téléphone. J'ai appris à mesurer avant d'optimiser et à comparer une
réécriture à des références.
