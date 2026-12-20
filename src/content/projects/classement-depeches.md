---
title: "Classement de dépêches de presse"
summary: "Classement automatique de dépêches de presse par lexiques pondérés, réalisé en binôme puis repris en 2026 pour fiabiliser son évaluation et le comparer à d’autres méthodes d’apprentissage."
teaser: "Classement automatique de dépêches de presse par lexiques pondérés."
tags: ["Java", "Maven", "JUnit", "GitHub Actions"]
kind: "algorithms"
status: "termine"
team: "En binôme"
year: 2024
order: 6
cover: algo
featured: false
links:
  repo: "https://github.com/aravenad/comparaison-algorithmique"
role:
  - "Lexiques écrits à la main pour l’économie et l’environnement-sciences, et la classe qui associe un mot à son poids."
  - "Fonctions de recherche dans les lexiques : poids d’un mot, catégorie au meilleur score."
  - "Génération automatique des lexiques, avec mon binôme."
  - "Optimisation : recherche dichotomique avec mon binôme, puis mots vides rangés dans un HashSet et calcul des scores par HashMap."
  - "En 2026, reprise seul du projet : corrections, tests, réglage des lexiques par validation croisée et comparaison avec d’autres méthodes."
sae: ["1.02"]
ac: ["AC12.01", "AC12.02", "AC12.03"]
learned:
  - "Mesurer le temps d’exécution d’un programme et réduire la complexité de ses algorithmes : recherche dichotomique, tables de hachage, tri adapté."
  - "Répartir un traitement entre plusieurs threads, et attendre qu’ils aient fini avant d’utiliser leur résultat."
  - "Évaluer un classifieur sur des données qu’il n’a jamais vues, et régler ses paramètres par validation croisée."
  - "Programmer sans bibliothèque des méthodes classiques d’apprentissage automatique : bayésien naïf, TF-IDF, plus proches voisins, régression logistique."
  - "Lire une matrice de confusion pour comprendre où un classifieur se trompe."
  - "Outiller un projet Java : Maven, tests JUnit 5, intégration continue avec GitHub Actions."
---

## Contexte

SAÉ 1.02 de première année de BUT, « Comparaison d'approches algorithmiques »,
menée en binôme du 15 au 19 janvier 2024. Un site de presse fictif voulait
trier ses articles par catégorie à partir des dépêches associées. L'IUT
fournissait le squelette du programme en Java et deux corpus de 500 dépêches
de 2008, l'un pour l'apprentissage, l'autre pour le test.

## Objectifs

- Classer chaque dépêche dans l'une des cinq catégories :
  environnement-sciences, culture, économie, politique et sports.
- Écrire à la main un lexique de mots pondérés par catégorie, puis les générer
  automatiquement.
- Analyser la complexité des algorithmes et réduire le temps d'exécution.

## Réalisation

### Phase 1 : lexiques manuels

Chaque lexique liste les mots caractéristiques d'une catégorie, avec un poids
de 1 à 3 : « match » ou « joueur » pour les sports. Une dépêche va à la
catégorie dont les mots pèsent le plus dans son texte.

### Phase 2 : génération automatique

Le programme construit ensuite les lexiques seul : chaque mot gagne un point à
chaque apparition dans une dépêche de la catégorie et en perd un ailleurs,
puis ce score devient un poids de 1 à 3. Les mots vides (le, de, avec…) sont
écartés.

### Phase 3 : efficacité

Pour réduire le temps d'exécution, nous avons cherché par dichotomie dans des
listes triées, rangé les mots vides dans un HashSet, calculé les scores avec
une HashMap et généré chaque lexique dans son propre thread.

## Reprise en 2026

En octobre 2026, j'ai repris le projet seul. La version rendue affichait 98 %
de réussite, mais en s'évaluant sur les dépêches qui avaient servi à
construire ses lexiques : sur des dépêches jamais vues, elle tombait à 74 %.

- **La fiabilité** : apprentissage et test sur des dépêches distinctes,
  threads attendus avant le classement, erreurs signalées au lieu d'être
  ignorées. Le projet passe sous Maven, avec une trentaine de tests JUnit 5
  lancés par GitHub Actions.
- **L'efficacité** : la génération des cinq lexiques passe de 210 à 15 ms, et
  le calcul des 2 500 scores de 560 à 5 ms, pour des résultats identiques.
- **Le réglage** : longueur minimale des mots et seuils des poids choisis par
  validation croisée sur les seules dépêches d'apprentissage. Les lexiques
  générés passent de 74 à 76 %.
- **La comparaison** : d'autres méthodes d'apprentissage, programmées sans
  bibliothèque et évaluées avec le même protocole. La meilleure, un bayésien
  naïf sur des morceaux de mots, atteint 78 %.

## Résultats

Sur les 500 dépêches de test, les lexiques écrits à la main en classent 58 %
correctement, les lexiques générés 76 % et le bayésien naïf 78 %. Toutes les
méthodes plafonnent autour de 75 à 79 % : les dépêches sont courtes et les
catégories se recouvrent. En 2024, le projet m'a appris à rendre un algorithme
plus rapide ; la reprise, à vérifier un bon résultat avant d'y croire, car nos
98 % venaient d'une erreur de protocole.
