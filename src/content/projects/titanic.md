---
title: "Le naufrage du Titanic en base de données"
summary: "Nous avons modélisé, créé et interrogé une base PostgreSQL sur le naufrage du Titanic, pour comprendre ce qui a décidé de la survie des passagers."
teaser: "Base de données sur le naufrage du Titanic, du schéma aux requêtes."
tags: ["PostgreSQL", "SQL"]
kind: "database"
status: "termine"
team: "En binôme"
year: 2024
order: 8
cover: erd
featured: true
role:
  - "Nous avons tout fait à deux, de l'analyse du naufrage aux requêtes : schéma entités-associations, schéma relationnel, scripts de création et de peuplement, requêtes et rapport."
sae: ["1.04"]
ac: ["AC14.01", "AC14.03"]
learned:
  - "Passer d'un schéma entités-associations à un schéma relationnel, en justifiant clés primaires, clés étrangères et cardinalités."
  - "Créer une base PostgreSQL par scripts : tables, contraintes d'intégrité, peuplement et contrôle des données insérées."
  - "Écrire des requêtes d'agrégation : COUNT et SUM, GROUP BY et HAVING, pourcentages arrondis avec ROUND."
  - "Combiner des requêtes : sous-requêtes corrélées, filtres IN, jointures sur quatre tables, UNION pour regrouper par tranche d'âge."
  - "Recouper un résultat par une seconde requête et vérifier que les sous-totaux retombent sur le total."
---

## Contexte

Ce projet de première année de BUT est la SAÉ 1.04, « Création d'une base de
données ». Nous l'avons mené en binôme et rendu en trois étapes, entre
décembre 2023 et janvier 2024. Il fallait modéliser, créer puis interroger une
base de données pour analyser la survie des passagers du Titanic. L'IUT
fournissait les données : 1 309 passagers, les domestiques et leurs
employeurs, les canots de sauvetage et leurs horaires.

## Objectifs

- Analyser le contexte historique du naufrage.
- Modéliser la base avec un schéma entités-associations.
- La créer sous PostgreSQL et la peupler.
- Répondre par des requêtes aux questions sur la survie des passagers.

## Réalisation

### Étape 1 : analyse et modélisation

Nous avons étudié plusieurs sources sur l'organisation du sauvetage. Nous en
avons tiré des règles de gestion sur les passagers, les ports d'embarquement,
les cabines et les canots. Le schéma entités-associations traduit ces règles.
Nous avons justifié chaque choix.

### Étape 2 : implémentation et peuplement

Nous avons vérifié le schéma relationnel. Nous avons ensuite écrit les scripts
SQL de création, les contraintes et le peuplement. Nous avons enfin contrôlé
l'intégrité des données insérées.

### Étape 3 : interrogation et analyse

Les requêtes comptent les survivants et les victimes par classe, puis par
catégorie : enfant, femme ou homme. Une seconde requête recoupe chaque
résultat. La somme des catégories ne retombait pas sur le total : il manquait
263 passagers sur 1 309. Leur âge n'était pas renseigné. Nous avons corrigé la
table. Les totaux donnent maintenant les 500 survivants et les 809 victimes.

D'autres requêtes étudient les canots, leur heure de mise à l'eau et le sort
des domestiques.

## Résultats

- **La classe** : 62 % des passagers de première classe ont survécu, contre 26
  % en troisième.
- **Le genre** : 75 % des femmes ont survécu, contre 17 % des hommes.
- **Les canots** : 97 % des passagers montés dans un canot ont survécu.

Ce sont des totaux faux qui ont révélé les âges manquants. Je vérifie donc un
résultat avant de l'interpréter.
