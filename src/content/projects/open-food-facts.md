---
title: "Open Food Facts et Nutri-Score"
summary: "Nettoyage sous PostgreSQL de la base Open Food Facts, analyse statistique sous R et rapport en anglais sur le Nutri-Score."
teaser: "Nettoyage d'Open Food Facts et analyse du Nutri-Score sous R."
tags: ["PostgreSQL", "SQL", "R", "R Markdown"]
kind: "database"
status: "termine"
team: "En binôme"
year: 2024
order: 9
cover: chart
role:
  - "Tout le travail mené à deux : script psql d’exploration et de nettoyage, statistiques et graphiques sous R, rapport en anglais et cadrage du projet."
sae: ["2.04"]
ac: ["AC14.01", "AC14.02"]
learned:
  - "Explorer une table de plusieurs millions de lignes par requêtes SQL, en n’en parcourant qu’une partie à la fois avec LIMIT et OFFSET."
  - "Nettoyer des données ouvertes saisies par des contributeurs : doublons, valeurs impossibles, codes-barres et valeurs nutritionnelles à vérifier."
  - "Préparer un jeu de données pour l’analyse : champs dérivés, tables temporaires, export en CSV par un script psql."
  - "Produire sous R des statistiques et des graphiques adaptés à une question, puis un rapport PDF avec R Markdown."
  - "Décrire des graphiques en anglais avec le vocabulaire des statistiques : comparatifs, quartiles, valeurs aberrantes."
---

## Contexte

SAÉ 2.04 de première année de BUT, « Exploitation d'une base de données »,
menée en binôme du 2 au 9 avril 2024, à la croisée des bases de données, des
statistiques et de l'anglais. La mise en situation : une association attachée
aux données ouvertes veut informer les consommateurs sur le Nutri-Score. Les
données venaient d'Open Food Facts, une base contributive, donc mal remplie :
plus de 3 millions de lignes, environ 7 Gio, interrogées sous PostgreSQL avec
une question précise par binôme.

## Objectifs

- Extraire de la base, par un script psql, un fichier CSV ne gardant que les
  données utiles, nettoyées.
- Produire sous R au moins cinq graphiques ou tableaux commentés.
- Rédiger en anglais une étude qui répond à la question posée.
- Cadrer le projet : contraintes, risques et moyens de les maîtriser.

## Réalisation

### Phase 1 : exploration et nettoyage

Des requêtes SQL ont d'abord exploré les champs utiles, quelques lignes à la
fois. Le nettoyage a supprimé les doublons et les valeurs impossibles, et
vérifié codes-barres et valeurs nutritionnelles ; des champs ajoutés, comme
produit bio ou vegan, simplifiaient l'analyse. Les données retenues passaient
par des tables temporaires avant l'export en CSV.

### Phase 2 : statistiques

Des statistiques simples présentaient les variables et faisaient ressortir les
valeurs aberrantes, puis graphiques et tableaux répondaient à la question, aux
couleurs du Nutri-Score. Le tout était assemblé en PDF avec R Markdown.

### Phase 3 : rapport en anglais

Le rapport présentait le Nutri-Score, les produits étudiés et le plan, puis
annonçait chaque graphique avant de l'interpréter, avec le vocabulaire propre
à chaque type de graphique.

### Gestion de projet

L'analyse du sujet a relevé les contraintes, de temps, de moyens et de
technologies, puis les risques qu'elles induisaient. Chaque risque était coté
par sa criticité, impact multiplié par probabilité, et assorti d'une mesure
préventive ou curative.

## Résultats

En une semaine, le projet a parcouru toute la chaîne d'une étude de données,
d'une base brute de plusieurs millions de lignes à un rapport en anglais. Il
m'a montré combien le nettoyage conditionne tout le reste : sans lui, les
graphiques racontent des tendances qui n'existent pas.
