---
title: "Open Food Facts et Nutri-Score"
summary: "Nous avons nettoyé la base Open Food Facts sous PostgreSQL, analysé ses données avec R et rédigé un rapport en anglais sur le Nutri-Score."
teaser: "Nettoyage d'Open Food Facts et analyse du Nutri-Score sous R."
tags: ["PostgreSQL", "SQL", "R", "R Markdown"]
kind: "database"
status: "termine"
team: "En binôme"
year: 2024
order: 9
cover: chart
role:
  - "Nous avons tout fait à deux : script psql d'exploration et de nettoyage, statistiques et graphiques sous R, rapport en anglais et cadrage du projet."
sae: ["2.04"]
ac: ["AC14.01", "AC14.02"]
learned:
  - "Explorer une table de plusieurs millions de lignes par requêtes SQL, en n'en parcourant qu'une partie à la fois avec LIMIT et OFFSET."
  - "Nettoyer des données ouvertes saisies par des contributeurs : doublons, valeurs impossibles, codes-barres et valeurs nutritionnelles à vérifier."
  - "Préparer un jeu de données pour l'analyse : champs dérivés, tables temporaires, export en CSV par un script psql."
  - "Produire sous R des statistiques et des graphiques adaptés à une question, puis un rapport PDF avec R Markdown."
  - "Décrire des graphiques en anglais avec le vocabulaire des statistiques : comparatifs, quartiles, valeurs aberrantes."
---

## Contexte

Ce projet de première année de BUT est la SAÉ 2.04, « Exploitation d'une base
de données ». Nous l'avons mené en binôme du 2 au 9 avril 2024. Il mêlait
bases de données, statistiques et anglais. Dans le scénario, une association
attachée aux données ouvertes veut informer les consommateurs sur le
Nutri-Score.

Les données venaient d'Open Food Facts. Des contributeurs remplissent cette
base, et elle est mal remplie. Elle comptait plus de 3 millions de lignes,
soit environ 7 Gio. Nous l'avons interrogée sous PostgreSQL. Chaque binôme
devait répondre à une question précise.

## Objectifs

- Extraire de la base, par un script psql, un fichier CSV ne gardant que les
  données utiles, nettoyées.
- Produire sous R au moins cinq graphiques ou tableaux commentés.
- Rédiger en anglais une étude qui répond à la question posée.
- Cadrer le projet : contraintes, risques et moyens de les maîtriser.

## Réalisation

### Phase 1 : exploration et nettoyage

Nous avons d'abord exploré les champs utiles avec des requêtes SQL, quelques
lignes à la fois. Nous avons supprimé les doublons et les valeurs impossibles.
Nous avons vérifié les codes-barres et les valeurs nutritionnelles. Nous avons
ajouté des champs, comme produit bio ou vegan, pour simplifier l'analyse. Les
données retenues passaient par des tables temporaires avant l'export en CSV.

### Phase 2 : statistiques

Des statistiques simples présentaient les variables et montraient les valeurs
aberrantes. Des graphiques et des tableaux répondaient ensuite à la question,
aux couleurs du Nutri-Score. Nous avons assemblé le tout en PDF avec R
Markdown.

### Phase 3 : rapport en anglais

Le rapport présentait le Nutri-Score, les produits étudiés et le plan. Il
annonçait chaque graphique, puis l'interprétait avec le vocabulaire adapté.

### Gestion de projet

Nous avons relevé les contraintes de temps, de moyens et de technologies, puis
les risques qu'elles créaient. Nous avons coté chaque risque en multipliant
son impact par sa probabilité. Chacun avait une mesure préventive ou curative.

## Résultats

En une semaine, nous sommes passés d'une base brute de plusieurs millions de
lignes à un rapport en anglais. Le nettoyage conditionne tout le reste. Sans
lui, les graphiques montrent des tendances qui n'existent pas.
