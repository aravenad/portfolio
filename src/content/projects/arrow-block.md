---
title: "Arrow Block"
summary: "Arrow Block est un jeu de réflexion en 3D pour téléphone. Un solveur vérifie ses 360 niveaux. Il tourne sur le web et sur Android, avec son propre moteur 3D en WebGL."
teaser: "Jeu de réflexion en 3D : 360 niveaux vérifiés par un solveur."
tags: ["JavaScript", "WebGL", "Capacitor", "Flutter", "Dart", "Android"]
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
  - "J'ai conçu le jeu : règles, dix-huit mondes et leurs mécaniques, progression, économie, missions et boutique cosmétique."
  - "J'ai piloté le développement avec une IA, Claude (Opus 5.5, puis 5.6). J'ai donné les consignes, fait les choix techniques, relu et validé chaque étape."
  - "J'ai développé la version web, son générateur de niveaux et son solveur."
  - "J'ai publié le jeu pour Android avec Capacitor, et écrit une seconde version en Flutter."
  - "J'ai testé le jeu et mesuré ses performances sur téléphone."
ac: ["AC21.02", "AC21.04"]
learned:
  - "Travailler avec une IA de code : cadrer sa tâche, vérifier ce qu'elle produit, prendre les décisions."
  - "Écrire un rendu 3D sans moteur : projection, tri des faces, éclairage et textures dessinés à la main."
  - "Traduire un programme d'un langage à l'autre et vérifier que son résultat ne change pas."
  - "Mesurer la fluidité d'une application sur un vrai téléphone."
  - "Régler la difficulté et l'économie d'un jeu en simulant des joueurs."
  - "Garder une seule source pour les niveaux et les textes, et générer le reste."
---

## Contexte

J'ai commencé ce projet personnel en 2026, pendant ma deuxième année de BUT.
Arrow Block est un jeu de réflexion en 3D. Le joueur défait une forme faite de
cubes fléchés. Il doit lancer les cubes dans le bon ordre. Un cube part dans
le sens de sa flèche. S'il en heurte un autre, le joueur perd un cœur. Le jeu
était d'abord une page web. C'est maintenant une application pour téléphone.

## Objectifs

- Créer un jeu complet : 18 mondes de 20 niveaux, un mode infini, un défi du
  jour, des missions et des pièces de puzzle à collectionner.
- N'y mettre ni publicité ni achat.
- Proposer des niveaux toujours faisables, de difficulté croissante.
- Obtenir une application fluide sur téléphone, en 11 langues.
- Publier ici une démo jouable, tirée de la même source.
- Découvrir ce qu'une IA de code permet sur un projet complet, et apprendre à
  m'en servir.

## Démarche : un projet mené avec l'IA

J'ai mené ce projet avec Claude, l'IA d'Anthropic. J'ai commencé en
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

Le jeu est écrit en JavaScript, sans framework ni bibliothèque. Un générateur
construit les 360 niveaux à partir d'une graine. Un solveur vérifie que chacun
se termine. L'intégration continue contrôle une empreinte des 120
premiers niveaux. Une modification ne peut donc pas changer les niveaux déjà
joués. Le navigateur génère les effets sonores. Les musiques sont des
enregistrements du domaine public.

La 3D reposait d'abord sur three.js. Un moteur WebGL2 écrit pour le jeu l'a
remplacé. Il dessine tous les cubes en quelques appels et ne met à jour que ceux
qui changent. Il baisse la résolution si la carte graphique ne suit pas. Le
script de la démo est passé de 229 à 115 Ko compressés.

La caméra se cadre seule. La première version tournait sans cesse et cachait
parfois les cubes jouables. La seconde lance des rayons dans la grille pour
mesurer ce que le joueur voit. Elle choisit la meilleure vue parmi 96. Des
parties simulées ont montré que les pierres la faisaient trop reculer dans 168
niveaux sur 360. Ce n’est plus le cas dans aucun.

### Équilibrage

Des joueurs simulés, du débutant à l'expert, parcourent tous les niveaux. Ils
ont révélé des niveaux trop durs et des chronos impossibles à tenir. Le chrono
suit maintenant la taille du niveau. Un cœur perdu revient après 25 cubes
sortis sans erreur. La même méthode règle les prix de la boutique.

### Application Android

L'application Android affiche la version web avec Capacitor. Elle cherche les
nouvelles versions au lancement et les installe si le joueur accepte. Une
commande construit, signe et publie chaque version. L'application se
[télécharge sur GitHub](https://github.com/aravenad/arrow-block-releases).

J'ai aussi réécrit l'application en Flutter, avec un rendu 3D maison sur le
canevas. Ce rendu projette les cubes et les trie de l'arrière
vers l'avant. Il ajoute l'éclairage et les flèches en texture, en un seul
appel de dessin.

La logique est traduite en Dart ligne à ligne. Un test la compare champ par
champ à la version JavaScript sur les 360 niveaux. Les deux applications
partagent la même sauvegarde. La version Flutter n'a pas encore la nouvelle
interface.

### Démo

La démo de cette page est la version web réduite à trois niveaux, suivis du mode
infini. Un court tutoriel, que l’on peut passer, explique d’abord comment jouer.
Elle tourne dans un cadre isolé, qui communique avec la page par messages. Elle
se joue aussi au clavier.

## Résultats

Sur un Samsung Galaxy S23, les niveaux de près de 200 cubes tournent à 120
images par seconde, avec les effets les plus lourds. Le jeu est traduit en 11
langues. Sa logique est testée en JavaScript et en Dart. J'ai appris à mesurer avant d'optimiser et à comparer une
réécriture à des références.
