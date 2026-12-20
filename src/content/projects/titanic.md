---
title: "Le naufrage du Titanic en base de données"
summary: "Modélisation en schéma entités-associations, implémentation PostgreSQL et interrogation d'une base de données sur le naufrage du Titanic."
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
  - "Tout le travail mené à deux, de l’analyse du naufrage aux requêtes : SEA, schéma relationnel, scripts de création et de peuplement, requêtes et rapport."
sae: ["1.04"]
ac: ["AC14.01", "AC14.03"]
learned:
  - "Passer d’un schéma entités-associations à un schéma relationnel, en justifiant clés primaires, clés étrangères et cardinalités."
  - "Créer une base PostgreSQL par scripts : tables, contraintes d’intégrité, peuplement et contrôle des données insérées."
  - "Écrire des requêtes d’agrégation : COUNT et SUM, GROUP BY et HAVING, pourcentages arrondis avec ROUND."
  - "Combiner des requêtes : sous-requêtes corrélées, filtres IN, jointures sur quatre tables, UNION pour regrouper par tranche d’âge."
  - "Recouper un résultat par une seconde requête et vérifier que les sous-totaux retombent sur le total."
---

## Contexte

SAÉ 1.04 de première année de BUT, « Création d'une base de données », menée
en binôme et rendue en trois étapes entre décembre 2023 et janvier 2024. Le
sujet : modéliser, créer puis interroger une base de données pour analyser ce
qui a décidé de la survie des passagers du Titanic. L'IUT fournissait les
données : 1 309 passagers, les domestiques et leurs employeurs, les canots de
sauvetage et leurs horaires.

## Objectifs

- Analyser le contexte historique du naufrage.
- Modéliser la base avec un schéma entités-associations.
- La créer sous PostgreSQL et la peupler.
- Répondre par des requêtes aux questions sur la survie des passagers.

## Réalisation

### Étape 1 : analyse et modélisation

Plusieurs sources sur l'organisation du sauvetage nous ont donné des règles de
gestion : passagers, ports d'embarquement, cabines, canots. Le schéma
entités-associations en a tiré les entités et leurs relations, chaque choix
étant justifié.

### Étape 2 : implémentation et peuplement

Après avoir vérifié le schéma relationnel dérivé, nous avons écrit les scripts
SQL de création, les contraintes et le peuplement, puis contrôlé l'intégrité
des données insérées.

### Étape 3 : interrogation et analyse

Les requêtes dénombrent survivants et victimes par classe, puis par catégorie
: enfant, femme ou homme. Chaque résultat est recoupé par une seconde requête.
En additionnant les catégories, il manquait 263 passagers sur 1 309, dont
l'âge n'était pas renseigné ; une fois la table corrigée, les totaux retombent
sur les 500 survivants et les 809 victimes. D'autres requêtes étudient les
canots, leur heure de mise à l'eau et le sort des domestiques.

## Résultats

La classe a beaucoup pesé : 62 % des passagers de première classe ont survécu,
contre 26 % en troisième. Le genre plus encore : 75 % des femmes, contre 17 %
des hommes. Monter dans un canot décidait presque de tout : 97 % de ceux qui y
ont pris place ont survécu. Le projet m'a appris qu'une modélisation
rigoureuse rend les analyses possibles, et qu'il faut vérifier un résultat
avant de l'interpréter : ce sont des totaux faux qui ont révélé les âges
manquants.
